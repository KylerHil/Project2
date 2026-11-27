import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const SURROUNDING_BLOCKS = 19;

export interface TaskMeta {
  id: string;
  title: string;
  category: "validation" | "scheduling" | "transformation" | "aggregation";
  functionName: string;
  /** Exact exported signature shown to the model, e.g. `export function f(x: number): boolean;` */
  signature: string;
}

export interface Task extends TaskMeta {
  dir: string;
  /** The 19 surrounding documentation blocks, in their fixed relative order. */
  blocks: string[];
  key: string;
  referencePath: string;
  testFiles: { general: string; key: string };
  /** Deliberately wrong implementations: `key-*.ts` must fail key tests, `general-*.ts` must fail general tests. */
  mutants: string[];
}

export function listTaskDirs(root: string): string[] {
  if (!existsSync(root)) return [];
  return readdirSync(root, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("_") && !d.name.startsWith("."))
    .map((d) => join(root, d.name))
    .sort();
}

export function loadTask(dir: string): Task {
  const meta = JSON.parse(readFileSync(join(dir, "task.json"), "utf8")) as TaskMeta;
  const blockDir = join(dir, "blocks");
  const blocks = readdirSync(blockDir)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((f) => readFileSync(join(blockDir, f), "utf8").trim());
  const mutantDir = join(dir, "mutants");
  const mutants = existsSync(mutantDir)
    ? readdirSync(mutantDir).filter((f) => f.endsWith(".ts")).sort().map((f) => join(mutantDir, f))
    : [];
  return {
    ...meta,
    dir,
    blocks,
    key: readFileSync(join(dir, "key.md"), "utf8").trim(),
    referencePath: join(dir, "reference.ts"),
    testFiles: { general: join(dir, "tests", "general.test.ts"), key: join(dir, "tests", "key.test.ts") },
    mutants,
  };
}

export function loadTasks(root: string): Task[] {
  return listTaskDirs(root).map(loadTask);
}
