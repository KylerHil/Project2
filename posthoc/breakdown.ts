/**
 * POST-HOC descriptive breakdown of a scored stage (not part of the frozen protocol;
 * reads only existing generations and scores, changes nothing).
 *
 *  - outcome counts per position (compile errors, timeouts, truncation reported separately)
 *  - compile-error categories
 *  - per-task key-pass counts by position
 *  - agreement across the three repeats of each task x position
 *  - key failures among compiled outputs, split into "ignored" (the code contains no trace of
 *    the key rule's distinctive constant / error code / field) and "attempted" (it does, but the
 *    key tests still fail). Markers are listed below; labels were spot-checked by hand.
 *
 * Writes results/<stage>/breakdown.json and results/<stage>/breakdown.md.
 * Usage: node posthoc/breakdown.ts --stage baseline
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { RESULTS_DIR, loadConfig } from "../src/config.ts";
import { extractCode } from "../src/extract.ts";
import { arg, readJsonl } from "../src/io.ts";

/** Evidence that the generated code engages with each task's key rule. */
export const KEY_MARKERS: Record<string, RegExp> = {
  "T01": /replace\([^)]*\\\.|replaceAll\(\s*["']\.["']|split\(\s*["']\.["']\)\.join/,
  "T02": /REPEATED_CHARACTERS/,
  "T03": /PO_BOX/,
  "T04": /RESERVED_NAME/,
  "T05": /SPAN_TOO_LONG/,
  "T06": /\b900\b|15\s*\*\s*60/,
  "T07": /new Date\([^)]*\+\s*1\s*,\s*0\)|daysInMonth|lastDay|getLastDay|last day/i,
  "T08": /\b660\b|11\s*\*\s*60|REST_TOO_SHORT/,
  "T09": /\.dates\b/,
  "T10": /\b1320\b|22\s*\*\s*60/,
  "T11": /:\s*null|=\s*null|\?\?\s*null|\?\s*null/,
  "T12": /\b60\b/,
  "T13": /["'`]00["'`]|\^00|\^\\\+\|00|\(\?:\\\+\|00\)/,
  "T14": /\[\$\{|`\[\$\{|\[\s*\+\s*\w+\s*\+\s*["']\]/,
  "T15": /metadata/,
  "T16": /Math\.round\([^;]*(tax|rate)/i,
  "T17": /tidepool\.io/i,
  "T18": /Math\.floor\(\s*\(\s*\w+(\.length)?\s*-\s*1\s*\)\s*\/\s*2\s*\)|length\s*\/\s*2\s*-\s*1|n\s*\/\s*2\s*-\s*1/,
  "T19": /damaged/,
  "T20": /length\s*(>=\s*3|>\s*2)/,
};

interface Score {
  id: string;
  taskId: string;
  position: number;
  repeat: number;
  outcome: string;
  compiled: boolean;
  keyPass: boolean;
  generalPass: boolean;
  key?: { passed: number; failed: number };
  compileOutput?: string;
}
interface Generation {
  id: string;
  text: string;
  finishReason: string | null;
}

const stage = arg("stage") ?? "baseline";
const genStage = stage.replace(/-exportfix$/, "");
const cfg = loadConfig();
const positions = cfg.positions;
const scores = readJsonl<Score>(join(RESULTS_DIR, stage, "scores.jsonl"));
const gens = new Map(readJsonl<Generation>(join(RESULTS_DIR, genStage, "generations.jsonl")).map((g) => [g.id, g]));
const taskIds = [...new Set(scores.map((s) => s.taskId))].sort();
const short = (t: string) => t.slice(0, 3);

// 1. Outcomes by position
const outcomes = [...new Set(scores.map((s) => s.outcome))].sort();
const byPosition: Record<number, Record<string, number>> = {};
for (const p of positions) byPosition[p] = Object.fromEntries(outcomes.map((o) => [o, 0]));
for (const s of scores) byPosition[s.position]![s.outcome]!++;

// 2. Compile-error categories
function compileCategory(out = ""): string {
  if (/TS2459|TS2724/.test(out)) return "function not exported";
  if (/TS7006|TS7031|TS7005/.test(out)) return "implicit any";
  if (/TS2304|TS2552/.test(out)) return "undefined name";
  return "other type error";
}
const compileCats: Record<string, Record<number, number>> = {};
for (const s of scores.filter((s) => s.outcome === "compile_error")) {
  const c = compileCategory(s.compileOutput);
  compileCats[c] ??= Object.fromEntries(positions.map((p) => [p, 0]));
  compileCats[c]![s.position]!++;
}

// 3. Per-task key passes (out of repeats) by position
const perTask: Record<string, Record<number, number>> = {};
for (const t of taskIds) perTask[t] = Object.fromEntries(positions.map((p) => [p, 0]));
for (const s of scores) if (s.keyPass) perTask[s.taskId]![s.position]!++;
const repeats = Math.max(...scores.map((s) => s.repeat)) + 1;
const constantTasks = taskIds.filter((t) => {
  const v = Object.values(perTask[t]!);
  return v.every((x) => x === 0) || v.every((x) => x === repeats);
});

// 4. Repeat agreement on keyPass
let unanimous = 0;
let cells = 0;
const mixedByPosition: Record<number, number> = Object.fromEntries(positions.map((p) => [p, 0]));
for (const t of taskIds)
  for (const p of positions) {
    const n = perTask[t]![p]!;
    cells++;
    if (n === 0 || n === repeats) unanimous++;
    else mixedByPosition[p]!++;
  }

// 5. Key failures among compiled outputs: ignored vs attempted
const keyFailures = scores.filter((s) => s.compiled && !s.keyPass && s.outcome !== "timeout");
const failureRows = keyFailures.map((s) => {
  const g = gens.get(s.id)!;
  const ex = extractCode(g.text);
  const code = ex.ok ? ex.code : "";
  const marker = KEY_MARKERS[short(s.taskId)]!;
  return {
    id: s.id,
    taskId: s.taskId,
    position: s.position,
    label: marker.test(code) ? "attempted" : "ignored",
    keyTestsPassed: s.key?.passed ?? 0,
    keyTestsFailed: s.key?.failed ?? 0,
  };
});
const failureByPosition: Record<number, { ignored: number; attempted: number }> = Object.fromEntries(
  positions.map((p) => [p, { ignored: 0, attempted: 0 }]),
);
for (const f of failureRows) failureByPosition[f.position]![f.label as "ignored" | "attempted"]++;
const failureByTask: Record<string, { ignored: number; attempted: number }> = {};
for (const f of failureRows) {
  failureByTask[f.taskId] ??= { ignored: 0, attempted: 0 };
  failureByTask[f.taskId]![f.label as "ignored" | "attempted"]++;
}

const report = {
  stage,
  generations: scores.length,
  outcomesByPosition: byPosition,
  compileErrorCategoriesByPosition: compileCats,
  keyPassByTaskAndPosition: perTask,
  repeatsPerCell: repeats,
  tasksConstantAcrossPositions: constantTasks,
  repeatAgreement: { cells, unanimous, mixed: cells - unanimous, mixedByPosition },
  keyFailuresCompiled: { total: failureRows.length, byPosition: failureByPosition, byTask: failureByTask, rows: failureRows },
};
writeFileSync(join(RESULTS_DIR, stage, "breakdown.json"), JSON.stringify(report, null, 2) + "\n");

// Markdown tables
const md: string[] = [`# Breakdown: ${stage} (post-hoc, descriptive)`, ""];
const head = (cols: string[]) => [`| ${cols.join(" | ")} |`, `|${cols.map(() => "---").join("|")}|`];
md.push("## Outcomes by key position", "", ...head(["outcome", ...positions.map(String), "total"]));
for (const o of outcomes) {
  const v = positions.map((p) => byPosition[p]![o]!);
  md.push(`| ${o} | ${v.join(" | ")} | ${v.reduce((a, b) => a + b, 0)} |`);
}
md.push("", "## Compile errors by category", "", ...head(["category", ...positions.map(String), "total"]));
for (const [c, v] of Object.entries(compileCats)) {
  const vals = positions.map((p) => v[p]!);
  md.push(`| ${c} | ${vals.join(" | ")} | ${vals.reduce((a, b) => a + b, 0)} |`);
}
md.push("", `## Key passes per task (out of ${repeats}) by key position`, "", ...head(["task", ...positions.map(String), "total"]));
for (const t of taskIds) {
  const vals = positions.map((p) => perTask[t]![p]!);
  md.push(`| ${t} | ${vals.join(" | ")} | ${vals.reduce((a, b) => a + b, 0)} |`);
}
md.push(
  "",
  `Tasks with the same result at every position (all ${repeats} or all 0): ${constantTasks.length ? constantTasks.join(", ") : "none"}.`,
  "",
  "## Agreement across repeats (keyPass)",
  "",
  `${unanimous} of ${cells} task x position cells have all ${repeats} repeats agreeing; ${cells - unanimous} are mixed.`,
  "",
  ...head(["", ...positions.map(String)]),
  `| mixed cells | ${positions.map((p) => mixedByPosition[p]).join(" | ")} |`,
  "",
  "## Key failures among compiled outputs",
  "",
  "*ignored*: no trace of the key rule's distinctive constant, error code or field in the code. *attempted*: the rule is present but the key tests still fail.",
  "",
  ...head(["", ...positions.map(String), "total"]),
);
for (const l of ["ignored", "attempted"] as const) {
  const vals = positions.map((p) => failureByPosition[p]![l]);
  md.push(`| ${l} | ${vals.join(" | ")} | ${vals.reduce((a, b) => a + b, 0)} |`);
}
md.push("", ...head(["task", "ignored", "attempted"]));
for (const [t, v] of Object.entries(failureByTask).sort()) md.push(`| ${t} | ${v.ignored} | ${v.attempted} |`);
writeFileSync(join(RESULTS_DIR, stage, "breakdown.md"), md.join("\n") + "\n");
console.log(md.join("\n"));
