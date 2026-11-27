/**
 * Writes every prompt variant for a stage to results/<stage>/prompts.jsonl (for review and token counting).
 * Usage: pnpm build-prompts --stage pilot|baseline|checklist|paragraph [--only <taskId>] [--out <path>]
 */
import { createHash } from "node:crypto";
import { join } from "node:path";
import { RESULTS_DIR, loadConfig, stageCondition, stageTaskDir, type Stage } from "../config.ts";
import { arg, writeJsonl } from "../io.ts";
import { buildPrompt } from "../prompt.ts";
import { basename } from "node:path";
import { listTaskDirs, loadTask } from "../tasks.ts";

const stage = (arg("stage") ?? "pilot") as Stage;
const cfg = loadConfig();
const only = arg("only");
const rows = listTaskDirs(stageTaskDir(stage))
  .filter((dir) => !only || basename(dir) === only)
  .map(loadTask)
  .flatMap((task) =>
  cfg.positions.map((position) => {
    const p = buildPrompt(task, position, stageCondition(stage));
    return {
      promptId: `${task.id}@${position}:${stageCondition(stage)}`,
      taskId: task.id,
      position,
      condition: stageCondition(stage),
      sha256: createHash("sha256").update(p.text).digest("hex"),
      ...p,
    };
  }),
);
const out = arg("out") ?? join(RESULTS_DIR, stage, "prompts.jsonl");
writeJsonl(out, rows);
console.log(`wrote ${rows.length} prompts to ${out}`);
