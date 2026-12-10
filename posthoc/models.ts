/**
 * POST-HOC extension (not part of the frozen protocol): does the baseline result hold for other models?
 *
 * Runs the frozen baseline condition (same 20 tasks, prompt builder, positions 1/5/10/15/20, seeds
 * 101/202/303, temperature/top-p/top-k/repeat penalty, extractor and evaluator) with a different
 * Ollama model. Only the model changes, plus the per-model settings listed in MODELS below.
 * Writes results/models/<slug>/.
 *
 *   node posthoc/models.ts generate --model gpt-oss-20b [--limit N]   append-only, resumable
 *   node posthoc/models.ts score    --model gpt-oss-20b               strict + export-fixed scores
 *   node posthoc/models.ts report   --model gpt-oss-20b               rates, middle penalty, bootstrap CIs
 */
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { RESULTS_DIR, ROOT, RUNS_DIR, loadConfig } from "../src/config.ts";
import { evaluate } from "../src/evaluate.ts";
import { extractCode } from "../src/extract.ts";
import { appendJsonl, arg, readJsonl, writeJsonl } from "../src/io.ts";
import { buildPrompt } from "../src/prompt.ts";
import { mulberry32, shuffle } from "../src/rng.ts";
import { loadTasks, type Task } from "../src/tasks.ts";
import { currentManifest, frozenManifest } from "../src/cli/freeze.ts";

interface ModelSpec {
  servedName: string;
  /** Output limit. Reasoning models spend tokens on thinking before the code, so they get more room. */
  maxTokens: number;
  /** Ollama `think` setting for reasoning models; omitted for the others. */
  think?: "low" | "medium" | "high";
}
const MODELS: Record<string, ModelSpec> = {
  "gpt-oss-20b": { servedName: "gpt-oss:20b", maxTokens: 6144, think: "low" },
  "deepseek-coder-v2-16b": { servedName: "deepseek-coder-v2:16b", maxTokens: 2048 },
};

const slug = arg("model") ?? "";
const spec = MODELS[slug];
if (!spec) throw new Error(`--model must be one of: ${Object.keys(MODELS).join(", ")}`);
const cfg = loadConfig();
const OUT = join(RESULTS_DIR, "models", slug);
const ORDER_SEED = 20261208;
const tasks = loadTasks(join(ROOT, "tasks"));
const taskById = new Map(tasks.map((t) => [t.id, t]));

/** Copied from posthoc/breakdown.ts (importing it would run that script). */
const KEY_MARKERS: Record<string, RegExp> = {
  T01: /replace\([^)]*\\\.|replaceAll\(\s*["']\.["']|split\(\s*["']\.["']\)\.join/,
  T02: /REPEATED_CHARACTERS/,
  T03: /PO_BOX/,
  T04: /RESERVED_NAME/,
  T05: /SPAN_TOO_LONG/,
  T06: /\b900\b|15\s*\*\s*60/,
  T07: /new Date\([^)]*\+\s*1\s*,\s*0\)|daysInMonth|lastDay|getLastDay|last day/i,
  T08: /\b660\b|11\s*\*\s*60|REST_TOO_SHORT/,
  T09: /\.dates\b/,
  T10: /\b1320\b|22\s*\*\s*60/,
  T11: /:\s*null|=\s*null|\?\?\s*null|\?\s*null/,
  T12: /\b60\b/,
  T13: /["'`]00["'`]|\^00|\^\\\+\|00|\(\?:\\\+\|00\)/,
  T14: /\[\$\{|`\[\$\{|\[\s*\+\s*\w+\s*\+\s*["']\]/,
  T15: /metadata/,
  T16: /Math\.round\([^;]*(tax|rate)/i,
  T17: /tidepool\.io/i,
  T18: /Math\.floor\(\s*\(\s*\w+(\.length)?\s*-\s*1\s*\)\s*\/\s*2\s*\)|length\s*\/\s*2\s*-\s*1|n\s*\/\s*2\s*-\s*1/,
  T19: /damaged/,
  T20: /length\s*(>=\s*3|>\s*2)/,
};

/** Same request as src/model.ts, with the model, output limit and think setting taken from MODELS. */
async function chat(prompt: string, seed: number) {
  const started = Date.now();
  const res = await fetch(`${cfg.model.baseUrl}/api/chat`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    signal: AbortSignal.timeout(cfg.generation.requestTimeoutMs),
    body: JSON.stringify({
      model: spec!.servedName,
      messages: [{ role: "user", content: prompt }],
      stream: false,
      keep_alive: "30m",
      ...(spec!.think ? { think: spec!.think } : {}),
      options: {
        temperature: cfg.generation.temperature,
        top_p: cfg.generation.topP,
        top_k: cfg.generation.topK,
        repeat_penalty: cfg.generation.repeatPenalty,
        num_predict: spec!.maxTokens,
        num_ctx: cfg.generation.contextWindow,
        seed,
      },
    }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  const body = (await res.json()) as {
    model?: string;
    message?: { content?: string; thinking?: string };
    done_reason?: string;
    prompt_eval_count?: number;
    eval_count?: number;
  };
  if (typeof body.message?.content !== "string") throw new Error(`no completion: ${JSON.stringify(body).slice(0, 300)}`);
  return {
    text: body.message.content,
    thinking: body.message.thinking ?? null,
    finishReason: body.done_reason ?? null,
    promptTokens: body.prompt_eval_count ?? null,
    completionTokens: body.eval_count ?? null,
    servedModel: body.model ?? null,
    elapsedMs: Date.now() - started,
  };
}

async function generate() {
  const frozen = frozenManifest();
  if (!frozen || frozen.sha256 !== currentManifest().sha256) throw new Error("protocol inputs differ from the freeze manifest");
  const jobs = tasks.flatMap((task) =>
    cfg.positions.flatMap((position) =>
      cfg.generation.baselineSeeds.map((seed, repeat) => ({ id: `${task.id}@${position}:${slug}#${repeat}`, task, position, seed, repeat })),
    ),
  );
  const outPath = join(OUT, "generations.jsonl");
  const done = new Set(readJsonl<{ id: string }>(outPath).map((r) => r.id));
  const todo = shuffle(jobs, ORDER_SEED).filter((j) => !done.has(j.id)).slice(0, Number(arg("limit") ?? Infinity));
  console.log(`${slug}: ${jobs.length} planned, ${done.size} done, running ${todo.length}`);
  for (const [i, job] of todo.entries()) {
    const prompt = buildPrompt(job.task, job.position, "baseline");
    for (let attempt = 1; ; attempt++) {
      try {
        const r = await chat(prompt.text, job.seed);
        appendJsonl(outPath, {
          id: job.id, model: slug, taskId: job.task.id, position: job.position, repeat: job.repeat, seed: job.seed,
          promptSha256: createHash("sha256").update(prompt.text).digest("hex"), freezeManifestSha256: frozen.sha256,
          settings: spec, attempt, createdAt: new Date().toISOString(), ...r,
        });
        console.log(`[${i + 1}/${todo.length}] ${job.id} ${r.finishReason} ${r.promptTokens}+${r.completionTokens} tok ${(r.elapsedMs / 1000).toFixed(1)}s`);
        break;
      } catch (e) {
        if (attempt >= 3) throw e;
        console.log(`[${i + 1}/${todo.length}] ${job.id} transport error, retrying: ${(e as Error).message}`);
      }
    }
  }
}

/** Same rule as posthoc/rescore-missing-export.ts. */
function addMissingExport(code: string, fn: string): string | null {
  const exported = new RegExp(`^export\\s+(async\\s+)?function\\s+${fn}\\b|^export\\s*\\{[^}]*\\b${fn}\\b`, "m");
  if (exported.test(code)) return null;
  const decl = new RegExp(`^((async\\s+)?function\\s+${fn}\\s*[(<])`, "m");
  return decl.test(code) ? code.replace(decl, "export $1") : null;
}

async function runOne(task: Task, code: string, dir: string) {
  const r = await evaluate(task, code, dir, cfg.evaluation);
  const generalPass = !!r.general?.pass;
  const keyPass = !!r.key?.pass;
  const timedOut = !!(r.general?.timedOut || r.key?.timedOut);
  const outcome = !r.compiled ? "compile_error" : timedOut ? "timeout" : generalPass && keyPass ? "pass" : keyPass ? "general_fail" : generalPass ? "key_fail" : "both_fail";
  return { compiled: r.compiled, generalPass, keyPass, outcome };
}

interface Score {
  id: string; taskId: string; position: number; repeat: number; outcome: string;
  compiled: boolean; keyPass: boolean; generalPass: boolean; exportPatched: boolean; fixedKeyPass: boolean;
  label: "pass" | "ignored" | "attempted" | "no_code";
}

async function score() {
  const gens = readJsonl<{ id: string; taskId: string; position: number; repeat: number; text: string; finishReason: string | null }>(join(OUT, "generations.jsonl"));
  const results: Score[] = new Array(gens.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      while (next < gens.length) {
        const i = next++;
        const g = gens[i]!;
        const task = taskById.get(g.taskId)!;
        const base = { id: g.id, taskId: g.taskId, position: g.position, repeat: g.repeat };
        const ex = g.finishReason === "length" ? null : extractCode(g.text);
        if (!ex?.ok) {
          results[i] = { ...base, outcome: ex ? `extract_${ex.reason}` : "truncated", compiled: false, keyPass: false, generalPass: false, exportPatched: false, fixedKeyPass: false, label: "no_code" };
          continue;
        }
        const dir = join(RUNS_DIR, "models", slug, g.id.replace(/[^A-Za-z0-9_.-]/g, "_"));
        const strict = await runOne(task, ex.code, dir);
        const fixed = addMissingExport(ex.code, task.functionName);
        const fx = fixed ? await runOne(task, fixed, dir + "-exportfix") : strict;
        const label = fx.keyPass ? "pass" : !fx.compiled ? "no_code" : KEY_MARKERS[g.taskId.slice(0, 3)]!.test(fixed ?? ex.code) ? "attempted" : "ignored";
        results[i] = { ...base, ...strict, exportPatched: !!fixed, fixedKeyPass: fx.keyPass, label };
        console.log(`${g.id}: ${strict.outcome}${fixed ? ` (export-fixed: ${fx.outcome})` : ""}`);
      }
    }),
  );
  writeJsonl(join(OUT, "scores.jsonl"), results);
}

function report() {
  const scores = readJsonl<Score>(join(OUT, "scores.jsonl"));
  const gens = readJsonl<{ finishReason: string | null; promptTokens: number | null; completionTokens: number | null; elapsedMs: number }>(join(OUT, "generations.jsonl"));
  const taskIds = [...new Set(scores.map((s) => s.taskId))].sort();
  const P = cfg.positions;
  const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const out: Record<string, unknown> = { model: slug, settings: spec, generations: scores.length, tasks: taskIds.length };
  const metric = {
    keyPass: (s: Score) => s.keyPass,
    fixedKeyPass: (s: Score) => s.fixedKeyPass,
    compiled: (s: Score) => s.compiled,
    generalPass: (s: Score) => s.generalPass,
    fullPass: (s: Score) => s.outcome === "pass",
  };
  for (const key of Object.keys(metric) as (keyof typeof metric)[]) {
    const cell = new Map<string, number>();
    for (const t of taskIds) for (const p of P) cell.set(`${t}@${p}`, mean(scores.filter((s) => s.taskId === t && s.position === p).map((s) => Number(metric[key](s)))));
    const stats = (ids: string[]) => {
      const r = P.map((p) => mean(ids.map((t) => cell.get(`${t}@${p}`)!)));
      const at = (p: number) => r[P.indexOf(p)]!;
      return [...r, mean(cfg.endPositions.map(at)) - at(cfg.middlePosition)];
    };
    const point = stats(taskIds);
    const rand = mulberry32(cfg.analysis.bootstrapSeed);
    const draws: number[][] = [];
    for (let b = 0; b < cfg.analysis.bootstrapResamples; b++) draws.push(stats(taskIds.map(() => taskIds[Math.floor(rand() * taskIds.length)]!)));
    const ci = point.map((_, k) => {
      const col = draws.map((d) => d[k]!).sort((a, b) => a - b);
      return [col[Math.floor(0.025 * col.length)]!, col[Math.floor(0.975 * col.length) - 1]!];
    });
    const names = [...P.map((p) => `position ${p}`), "middle penalty"];
    out[key] = Object.fromEntries(names.map((n, k) => [n, { value: point[k], ci95: ci[k] }]));
    console.log(`\n${key}`);
    names.forEach((n, k) => console.log(`  ${n.padEnd(14)} ${(100 * point[k]!).toFixed(1).padStart(6)}  [${(100 * ci[k]![0]!).toFixed(1)}, ${(100 * ci[k]![1]!).toFixed(1)}]`));
  }
  const count = (f: (s: Score) => boolean) => Object.fromEntries(P.map((p) => [p, scores.filter((s) => s.position === p && f(s)).length]));
  out.counts = {
    truncated: count((s) => s.outcome === "truncated"),
    extractFail: count((s) => s.outcome.startsWith("extract_")),
    compileErrors: count((s) => !s.compiled),
    missingExport: count((s) => s.exportPatched),
    ignored: count((s) => s.label === "ignored"),
    attempted: count((s) => s.label === "attempted"),
  };
  const sorted = (xs: number[]) => [...xs].sort((a, b) => a - b);
  const med = (xs: number[]) => sorted(xs)[Math.floor(xs.length / 2)];
  out.run = {
    medianSeconds: med(gens.map((g) => g.elapsedMs / 1000)),
    maxPromptTokens: Math.max(...gens.map((g) => g.promptTokens ?? 0)),
    medianCompletionTokens: med(gens.map((g) => g.completionTokens ?? 0)),
  };
  console.log("\ncounts by position:", JSON.stringify(out.counts), "\nrun:", JSON.stringify(out.run));
  writeFileSync(join(OUT, "report.json"), JSON.stringify(out, null, 2) + "\n");
}

const cmd = process.argv[2];
if (cmd === "generate") await generate();
else if (cmd === "score") await score();
else if (cmd === "report") report();
else throw new Error("usage: node posthoc/models.ts generate|score|report --model <slug>");
