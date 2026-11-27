/**
 * Checks every task before any study output is collected:
 *  - 19 surrounding blocks + key, key appears once in every position variant
 *  - reference passes general and key suites
 *  - key-* mutants fail the key suite and pass the general suite
 *  - general-* mutants fail the general suite
 * Usage: pnpm validate-tasks [--only P01-room-booking]
 */
import { readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { ROOT, RUNS_DIR, loadConfig } from "../config.ts";
import { evaluate } from "../evaluate.ts";
import { arg } from "../io.ts";
import { buildPrompt } from "../prompt.ts";
import { listTaskDirs, loadTask } from "../tasks.ts";

const cfg = loadConfig();
const only = arg("only");
const tasks = [...listTaskDirs(join(ROOT, "pilot-tasks")), ...listTaskDirs(join(ROOT, "tasks"))]
  .filter((dir) => !only || basename(dir) === only)
  .map(loadTask);
let problems = 0;
const fail = (id: string, msg: string) => {
  problems++;
  console.log(`  ✗ ${id}: ${msg}`);
};

for (const task of tasks) {
  console.log(task.id);
  try {
    const variants = cfg.positions.map((p) => buildPrompt(task, p, "baseline").text);
    const sorted = (s: string) => s.split("\n").sort().join("\n");
    if (new Set(variants.map(sorted)).size !== 1) fail(task.id, "position variants do not contain the same text");
  } catch (e) {
    fail(task.id, (e as Error).message);
    continue;
  }
  const opts = cfg.evaluation;
  const ref = await evaluate(task, readFileSync(task.referencePath, "utf8"), join(RUNS_DIR, "_validate", task.id, "reference"), opts);
  if (!ref.compiled) fail(task.id, `reference does not compile\n${ref.compileOutput}`);
  else if (!ref.general?.pass || !ref.key?.pass) fail(task.id, `reference fails tests\n${ref.general?.output}\n${ref.key?.output}`);
  else console.log(`  ✓ reference passes (general ${ref.general.passed}, key ${ref.key.passed})`);

  if (!task.mutants.some((m) => basename(m).startsWith("key-"))) fail(task.id, "no key-* mutant to show the key tests detect a violation");
  for (const m of task.mutants) {
    const name = basename(m, ".ts");
    const r = await evaluate(task, readFileSync(m, "utf8"), join(RUNS_DIR, "_validate", task.id, name), opts);
    if (!r.compiled) fail(task.id, `mutant ${name} does not compile`);
    else if (name.startsWith("key-") && (r.key?.pass || !r.general?.pass))
      fail(task.id, `mutant ${name} should fail key tests only (general=${r.general?.pass}, key=${r.key?.pass})`);
    else if (name.startsWith("general-") && r.general?.pass) fail(task.id, `mutant ${name} should fail general tests`);
    else console.log(`  ✓ mutant ${name} caught`);
  }
}
console.log(problems ? `\n${problems} problem(s)` : `\nall ${tasks.length} task(s) valid`);
process.exitCode = problems ? 1 : 0;
