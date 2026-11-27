/**
 * Extracts and executes every generation of a stage; writes results/<stage>/scores.jsonl.
 * Each generation gets a fresh working directory under runs/<stage>/.
 * Usage: pnpm score --stage pilot|baseline|checklist|paragraph [--concurrency 4]
 */
import { join } from "node:path";
import { RESULTS_DIR, RUNS_DIR, loadConfig, stageTaskDir, type Stage } from "../config.ts";
import { evaluate } from "../evaluate.ts";
import { extractCode } from "../extract.ts";
import { arg, readJsonl, writeJsonl } from "../io.ts";
import { loadTasks } from "../tasks.ts";

interface Generation {
  id: string;
  taskId: string;
  position: number;
  condition: string;
  repeat: number;
  text: string;
  finishReason: string | null;
}

const stage = (arg("stage") ?? "pilot") as Stage;
const concurrency = Number(arg("concurrency") ?? 4);
const cfg = loadConfig();
const tasks = new Map(loadTasks(stageTaskDir(stage)).map((t) => [t.id, t]));
const gens = readJsonl<Generation>(join(RESULTS_DIR, stage, "generations.jsonl"));

async function score(g: Generation) {
  const task = tasks.get(g.taskId);
  if (!task) throw new Error(`unknown task ${g.taskId}`);
  const base = { id: g.id, taskId: g.taskId, position: g.position, condition: g.condition, repeat: g.repeat, finishReason: g.finishReason };
  const failed = (outcome: string) => ({ ...base, outcome, extracted: false, compiled: false, generalPass: false, keyPass: false });
  // Truncated outputs count as failures in every metric, even if a partial module would extract.
  if (g.finishReason === "length") return failed("truncated");
  const ex = extractCode(g.text);
  if (!ex.ok) return failed(`extract_${ex.reason}`);
  const safeId = g.id.replace(/[^A-Za-z0-9_.-]/g, "_");
  const r = await evaluate(task, ex.code, join(RUNS_DIR, stage, safeId), cfg.evaluation);
  const generalPass = !!r.general?.pass;
  const keyPass = !!r.key?.pass;
  const timedOut = !!(r.general?.timedOut || r.key?.timedOut);
  const outcome = !r.compiled ? "compile_error" : timedOut ? "timeout" : generalPass && keyPass ? "pass" : keyPass ? "general_fail" : generalPass ? "key_fail" : "both_fail";
  return {
    ...base,
    outcome,
    extractMode: ex.mode,
    extracted: true,
    compiled: r.compiled,
    generalPass,
    keyPass,
    general: r.general && { passed: r.general.passed, failed: r.general.failed },
    key: r.key && { passed: r.key.passed, failed: r.key.failed },
    compileOutput: r.compiled ? undefined : r.compileOutput.slice(0, 4000),
  };
}

const results: Awaited<ReturnType<typeof score>>[] = new Array(gens.length);
let next = 0;
await Promise.all(
  Array.from({ length: concurrency }, async () => {
    while (next < gens.length) {
      const i = next++;
      results[i] = await score(gens[i]!);
      console.log(`${results[i]!.id}: ${results[i]!.outcome}`);
    }
  }),
);
writeJsonl(join(RESULTS_DIR, stage, "scores.jsonl"), results);
const tally = results.reduce<Record<string, number>>((m, r) => ((m[r.outcome] = (m[r.outcome] ?? 0) + 1), m), {});
console.log(`\nscored ${results.length}:`, tally);
