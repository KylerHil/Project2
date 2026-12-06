/**
 * POST-HOC follow-up (not part of the frozen protocol): why did key position 1 do worst?
 * Design and predictions: docs/FRONT-FOLLOWUP.md.
 *
 * Re-runs the baseline condition at key positions 1, 2 and 4 with new seeds, using the frozen
 * prompt builder, model client, extractor and evaluator unchanged. Writes results/front-followup/.
 *
 *   node posthoc/front-followup.ts generate [--limit N]   append-only, resumable
 *   node posthoc/front-followup.ts score                   strict + export-fixed scores
 *   node posthoc/front-followup.ts report                  rates, paired differences, bootstrap CIs
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { RESULTS_DIR, ROOT, RUNS_DIR, loadConfig } from "../src/config.ts";
import { evaluate } from "../src/evaluate.ts";
import { extractCode } from "../src/extract.ts";
import { appendJsonl, arg, readJsonl, writeJsonl } from "../src/io.ts";
import { TransportError, chat } from "../src/model.ts";
import { buildPrompt } from "../src/prompt.ts";
import { mulberry32, shuffle } from "../src/rng.ts";
import { loadTasks, type Task } from "../src/tasks.ts";
import { currentManifest, frozenManifest } from "../src/cli/freeze.ts";

const STAGE = "front-followup";
const POSITIONS = [1, 2, 4];
const SEEDS = [505, 606, 707];
const ORDER_SEED = 20261204;
const OUT = join(RESULTS_DIR, STAGE);
const cfg = loadConfig();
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

interface Generation {
  id: string;
  taskId: string;
  position: number;
  repeat: number;
  text: string;
  finishReason: string | null;
}
interface Score {
  id: string;
  taskId: string;
  position: number;
  repeat: number;
  outcome: string;
  compiled: boolean;
  keyPass: boolean;
  generalPass: boolean;
  exportPatched: boolean;
  fixedKeyPass: boolean;
  label: "pass" | "ignored" | "attempted" | "no_code";
}

async function generate() {
  const frozen = frozenManifest();
  if (!frozen || frozen.sha256 !== currentManifest().sha256) throw new Error("protocol inputs differ from the freeze manifest");
  const configSha = createHash("sha256").update(readFileSync(join(ROOT, "config", "study.json"))).digest("hex");
  const jobs = tasks.flatMap((task) =>
    POSITIONS.flatMap((position) => SEEDS.map((seed, repeat) => ({ id: `${task.id}@${position}:followup#${repeat}`, task, position, seed, repeat }))),
  );
  const outPath = join(OUT, "generations.jsonl");
  const done = new Set(readJsonl<{ id: string }>(outPath).map((r) => r.id));
  const todo = shuffle(jobs, ORDER_SEED).filter((j) => !done.has(j.id)).slice(0, Number(arg("limit") ?? Infinity));
  console.log(`${STAGE}: ${jobs.length} planned, ${done.size} done, running ${todo.length}`);
  for (const [i, job] of todo.entries()) {
    const prompt = buildPrompt(job.task, job.position, "baseline");
    for (let attempt = 1; ; attempt++) {
      try {
        const r = await chat(cfg, prompt.text, job.seed);
        appendJsonl(outPath, {
          id: job.id, stage: STAGE, taskId: job.task.id, position: job.position, condition: "baseline", repeat: job.repeat, seed: job.seed,
          promptSha256: createHash("sha256").update(prompt.text).digest("hex"), configSha256: configSha, freezeManifestSha256: frozen.sha256,
          attempt, createdAt: new Date().toISOString(), ...r,
        });
        console.log(`[${i + 1}/${todo.length}] ${job.id} ${r.finishReason} ${(r.elapsedMs / 1000).toFixed(1)}s`);
        break;
      } catch (e) {
        if (!(e instanceof TransportError) || attempt >= 3) throw e;
        console.log(`[${i + 1}/${todo.length}] ${job.id} transport error, retrying: ${e.message}`);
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

async function score() {
  const gens = readJsonl<Generation>(join(OUT, "generations.jsonl"));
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
          results[i] = { ...base, outcome: ex ? "extract_fail" : "truncated", compiled: false, keyPass: false, generalPass: false, exportPatched: false, fixedKeyPass: false, label: "no_code" };
          continue;
        }
        const dir = join(RUNS_DIR, STAGE, g.id.replace(/[^A-Za-z0-9_.-]/g, "_"));
        const strict = await runOne(task, ex.code, dir);
        const fixed = addMissingExport(ex.code, task.functionName);
        const fx = fixed ? await runOne(task, fixed, dir + "-exportfix") : strict;
        const marker = KEY_MARKERS[g.taskId.slice(0, 3)]!;
        const label = fx.keyPass ? "pass" : !fx.compiled ? "no_code" : marker.test(fixed ?? ex.code) ? "attempted" : "ignored";
        results[i] = { ...base, ...strict, exportPatched: !!fixed, fixedKeyPass: fx.keyPass, label };
        console.log(`${g.id}: ${strict.outcome}${fixed ? ` (export-fixed: ${fx.outcome})` : ""}`);
      }
    }),
  );
  writeJsonl(join(OUT, "scores.jsonl"), results);
}

function report() {
  const scores = readJsonl<Score>(join(OUT, "scores.jsonl"));
  const taskIds = [...new Set(scores.map((s) => s.taskId))].sort();
  const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const cell = (key: "keyPass" | "fixedKeyPass") => {
    const m = new Map<string, number>();
    for (const t of taskIds) for (const p of POSITIONS) m.set(`${t}@${p}`, mean(scores.filter((s) => s.taskId === t && s.position === p).map((s) => Number(s[key]))));
    return m;
  };
  const stats = (c: Map<string, number>, ids: string[]) => {
    const r = Object.fromEntries(POSITIONS.map((p) => [p, mean(ids.map((t) => c.get(`${t}@${p}`)!))]));
    return [r[1]!, r[2]!, r[4]!, r[2]! - r[1]!, r[4]! - r[1]!];
  };
  const names = ["position 1", "position 2", "position 4", "2 minus 1", "4 minus 1"];
  const out: Record<string, unknown> = { stage: STAGE, generations: scores.length, tasks: taskIds.length };
  for (const key of ["keyPass", "fixedKeyPass"] as const) {
    const c = cell(key);
    const point = stats(c, taskIds);
    const rand = mulberry32(cfg.analysis.bootstrapSeed);
    const draws: number[][] = [];
    for (let b = 0; b < cfg.analysis.bootstrapResamples; b++) draws.push(stats(c, taskIds.map(() => taskIds[Math.floor(rand() * taskIds.length)]!)));
    const ci = point.map((_, k) => {
      const col = draws.map((d) => d[k]!).sort((a, b) => a - b);
      return [col[Math.floor(0.025 * col.length)]!, col[Math.floor(0.975 * col.length) - 1]!];
    });
    out[key] = Object.fromEntries(names.map((n, k) => [n, { value: point[k], ci95: ci[k] }]));
    console.log(`\n${key === "keyPass" ? "key pass (strict)" : "key pass (export-fixed)"}`);
    names.forEach((n, k) => console.log(`  ${n.padEnd(10)} ${(100 * point[k]!).toFixed(1).padStart(6)}  [${(100 * ci[k]![0]!).toFixed(1)}, ${(100 * ci[k]![1]!).toFixed(1)}]`));
  }
  const count = (f: (s: Score) => boolean) => Object.fromEntries(POSITIONS.map((p) => [p, scores.filter((s) => s.position === p && f(s)).length]));
  out.counts = {
    compileErrors: count((s) => !s.compiled),
    missingExport: count((s) => s.exportPatched),
    ignored: count((s) => s.label === "ignored"),
    attempted: count((s) => s.label === "attempted"),
  };
  console.log("\ncounts by position (1 / 2 / 4):", JSON.stringify(out.counts));
  writeFileSync(join(OUT, "report.json"), JSON.stringify(out, null, 2) + "\n");
}

const cmd = process.argv[2];
if (cmd === "generate") await generate();
else if (cmd === "score") await score();
else if (cmd === "report") report();
else throw new Error("usage: node posthoc/front-followup.ts generate|score|report");
