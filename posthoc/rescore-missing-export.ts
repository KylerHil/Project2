/**
 * POST-HOC sensitivity analysis (not part of the frozen protocol).
 *
 * In the baseline, most compile errors came from the model defining the requested
 * function without the `export` keyword (or, for T09, defining it but not exporting it),
 * so the tests could not import it. That failure is unrelated to the key requirement but
 * forces keyPass = false.
 *
 * Rule, applied uniformly to every generation of a stage: if the extracted module
 * declares the target function at top level as `function <name>(` / `async function <name>(`
 * and never exports it, prefix that declaration with `export ` and re-evaluate.
 * Everything else is copied from the original scores unchanged.
 *
 * Writes results/<stage>-exportfix/scores.jsonl; then run
 *   pnpm analyze --stage <stage>-exportfix
 * Usage: node posthoc/rescore-missing-export.ts --stage baseline
 */
import { join } from "node:path";
import { RESULTS_DIR, RUNS_DIR, loadConfig, stageTaskDir, type Stage } from "../src/config.ts";
import { evaluate } from "../src/evaluate.ts";
import { extractCode } from "../src/extract.ts";
import { arg, readJsonl, writeJsonl } from "../src/io.ts";
import { loadTasks } from "../src/tasks.ts";

interface Generation {
  id: string;
  taskId: string;
  text: string;
  finishReason: string | null;
}
interface Score {
  id: string;
  outcome: string;
  [k: string]: unknown;
}

const stage = (arg("stage") ?? "baseline") as Stage;
const outStage = `${stage}-exportfix`;
const cfg = loadConfig();
const tasks = new Map(loadTasks(stageTaskDir(stage)).map((t) => [t.id, t]));
const gens = new Map(readJsonl<Generation>(join(RESULTS_DIR, stage, "generations.jsonl")).map((g) => [g.id, g]));
const scores = readJsonl<Score>(join(RESULTS_DIR, stage, "scores.jsonl"));

function addMissingExport(code: string, fn: string): string | null {
  const exported = new RegExp(`^export\\s+(async\\s+)?function\\s+${fn}\\b|^export\\s*\\{[^}]*\\b${fn}\\b`, "m");
  if (exported.test(code)) return null;
  const decl = new RegExp(`^((async\\s+)?function\\s+${fn}\\s*[(<])`, "m");
  if (!decl.test(code)) return null;
  return code.replace(decl, "export $1");
}

const out: Score[] = [];
let patched = 0;
for (const s of scores) {
  const g = gens.get(s.id)!;
  const task = tasks.get(g.taskId)!;
  const ex = g.finishReason === "length" ? null : extractCode(g.text);
  const fixed = ex?.ok ? addMissingExport(ex.code, task.functionName) : null;
  if (!fixed) {
    out.push({ ...s, exportPatched: false });
    continue;
  }
  patched++;
  const r = await evaluate(task, fixed, join(RUNS_DIR, outStage, s.id.replace(/[^A-Za-z0-9_.-]/g, "_")), cfg.evaluation);
  const generalPass = !!r.general?.pass;
  const keyPass = !!r.key?.pass;
  const timedOut = !!(r.general?.timedOut || r.key?.timedOut);
  const outcome = !r.compiled ? "compile_error" : timedOut ? "timeout" : generalPass && keyPass ? "pass" : keyPass ? "general_fail" : generalPass ? "key_fail" : "both_fail";
  console.log(`${s.id}: ${s.outcome} -> ${outcome}`);
  out.push({
    ...s,
    exportPatched: true,
    originalOutcome: s.outcome,
    outcome,
    compiled: r.compiled,
    generalPass,
    keyPass,
    general: r.general && { passed: r.general.passed, failed: r.general.failed },
    key: r.key && { passed: r.key.passed, failed: r.key.failed },
    compileOutput: r.compiled ? undefined : r.compileOutput.slice(0, 4000),
  });
}
writeJsonl(join(RESULTS_DIR, outStage, "scores.jsonl"), out);
const tally = out.reduce<Record<string, number>>((m, r) => ((m[r.outcome] = (m[r.outcome] ?? 0) + 1), m), {});
console.log(`\npatched ${patched} of ${out.length}:`, tally);
