/**
 * Runs generations for a stage in a seeded random order. Append-only and resumable: rows already in
 * results/<stage>/generations.jsonl are skipped. Transport failures (no model output) are retried and
 * logged to transport-errors.jsonl; any model output, good or bad, is kept as-is.
 * Usage: pnpm generate --stage pilot|baseline|checklist|paragraph [--limit N]
 */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { RESULTS_DIR, ROOT, loadConfig, stageCondition, stageTaskDir, type Stage } from "../config.ts";
import { appendJsonl, arg, readJsonl } from "../io.ts";
import { TransportError, chat } from "../model.ts";
import { buildPrompt } from "../prompt.ts";
import { shuffle } from "../rng.ts";
import { loadTasks } from "../tasks.ts";
import { currentManifest, frozenManifest } from "./freeze.ts";

const MAX_TRANSPORT_RETRIES = 3;
const stage = (arg("stage") ?? "pilot") as Stage;
const limit = Number(arg("limit") ?? Infinity);
const cfg = loadConfig();
const condition = stageCondition(stage);
const configSha = createHash("sha256").update(readFileSync(join(ROOT, "config", "study.json"))).digest("hex");
// Main stages only run against the frozen protocol; the pilot may run before the freeze.
let manifestSha: string | null = null;
if (stage !== "pilot") {
  const frozen = frozenManifest();
  const cur = currentManifest();
  if (!frozen || frozen.sha256 !== cur.sha256) {
    throw new Error("protocol inputs differ from config/freeze-manifest.json; run `pnpm freeze --check` to see what changed");
  }
  manifestSha = frozen.sha256;
}
const seeds =
  stage === "baseline" ? cfg.generation.baselineSeeds : stage === "pilot" ? [cfg.generation.baselineSeeds[0]!] : [cfg.generation.reminderSeed];

const tasks = loadTasks(stageTaskDir(stage));
const jobs = tasks.flatMap((task) =>
  cfg.positions.flatMap((position) =>
    seeds.map((seed, repeat) => ({ id: `${task.id}@${position}:${condition}#${repeat}`, task, position, seed, repeat })),
  ),
);
const ordered = shuffle(jobs, cfg.orderSeed + stage.length);
const outPath = join(RESULTS_DIR, stage, "generations.jsonl");
const done = new Set(readJsonl<{ id: string }>(outPath).map((r) => r.id));
const todo = ordered.filter((j) => !done.has(j.id)).slice(0, limit);
console.log(`${stage}: ${jobs.length} planned, ${done.size} done, running ${todo.length}`);

for (const [i, job] of todo.entries()) {
  const prompt = buildPrompt(job.task, job.position, condition);
  for (let attempt = 1; ; attempt++) {
    try {
      const r = await chat(cfg, prompt.text, job.seed);
      appendJsonl(outPath, {
        id: job.id,
        stage,
        taskId: job.task.id,
        position: job.position,
        condition,
        repeat: job.repeat,
        seed: job.seed,
        promptSha256: createHash("sha256").update(prompt.text).digest("hex"),
        configSha256: configSha,
        freezeManifestSha256: manifestSha,
        attempt,
        createdAt: new Date().toISOString(),
        ...r,
      });
      console.log(`[${i + 1}/${todo.length}] ${job.id} ${r.finishReason} ${r.completionTokens ?? "?"} tok ${(r.elapsedMs / 1000).toFixed(1)}s`);
      break;
    } catch (e) {
      if (!(e instanceof TransportError)) throw e;
      appendJsonl(join(RESULTS_DIR, stage, "transport-errors.jsonl"), { id: job.id, attempt, at: new Date().toISOString(), error: e.message });
      console.log(`[${i + 1}/${todo.length}] ${job.id} transport error (attempt ${attempt}): ${e.message}`);
      if (attempt >= MAX_TRANSPORT_RETRIES) {
        process.exitCode = 1;
        break;
      }
    }
  }
}
