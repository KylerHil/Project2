/**
 * Position rates, middle-position penalty, and task-level bootstrap CIs.
 * Baseline: average the repeats within task×position, then average across tasks.
 * Reminder stages: compare with the baseline per position, paired by task.
 * Usage: pnpm analyze --stage baseline|checklist|paragraph|pilot
 */
import { join } from "node:path";
import { writeFileSync } from "node:fs";
import { RESULTS_DIR, loadConfig, type Stage } from "../config.ts";
import { arg, readJsonl } from "../io.ts";
import { mulberry32 } from "../rng.ts";

interface Score {
  taskId: string;
  position: number;
  compiled: boolean;
  generalPass: boolean;
  keyPass: boolean;
  outcome: string;
}
type Metric = "keyPass" | "compiled" | "generalPass" | "fullPass";

const stage = (arg("stage") ?? "baseline") as Stage;
const cfg = loadConfig();
const value = (s: Score, m: Metric) => Number(m === "fullPass" ? s.generalPass && s.keyPass : s[m]);
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** task -> position -> mean over repeats */
function table(scores: Score[], metric: Metric): Map<string, Map<number, number>> {
  const acc = new Map<string, Map<number, number[]>>();
  for (const s of scores) {
    const byPos = acc.get(s.taskId) ?? new Map<number, number[]>();
    byPos.set(s.position, [...(byPos.get(s.position) ?? []), value(s, metric)]);
    acc.set(s.taskId, byPos);
  }
  return new Map([...acc].map(([t, m]) => [t, new Map([...m].map(([p, v]) => [p, mean(v)]))]));
}

function summarize(t: Map<string, Map<number, number>>, taskIds: string[]) {
  const rate = (p: number) => mean(taskIds.map((id) => t.get(id)?.get(p) ?? NaN));
  const rates = Object.fromEntries(cfg.positions.map((p) => [p, rate(p)]));
  const penalty = mean(cfg.endPositions.map(rate)) - rate(cfg.middlePosition);
  return { rates, penalty };
}

function bootstrap<T>(taskIds: string[], stat: (ids: string[]) => T, pick: (x: T) => number[]): [number, number][] {
  const rand = mulberry32(cfg.analysis.bootstrapSeed);
  const draws: number[][] = [];
  for (let b = 0; b < cfg.analysis.bootstrapResamples; b++) {
    const ids = taskIds.map(() => taskIds[Math.floor(rand() * taskIds.length)]!);
    draws.push(pick(stat(ids)));
  }
  return draws[0]!.map((_, k) => {
    const col = draws.map((d) => d[k]!).sort((a, b) => a - b);
    return [col[Math.floor(0.025 * col.length)]!, col[Math.floor(0.975 * col.length) - 1]!];
  });
}

const pct = (x: number) => (100 * x).toFixed(1).padStart(6);
const scores = readJsonl<Score>(join(RESULTS_DIR, stage, "scores.jsonl"));
if (!scores.length) throw new Error(`no scores for ${stage}; run pnpm score --stage ${stage}`);
const taskIds = [...new Set(scores.map((s) => s.taskId))].sort();
const report: Record<string, unknown> = { stage, tasks: taskIds.length, generations: scores.length };

for (const metric of ["keyPass", "compiled", "generalPass", "fullPass"] as Metric[]) {
  const t = table(scores, metric);
  const s = summarize(t, taskIds);
  const ci = bootstrap(taskIds, (ids) => summarize(t, ids), (x) => [...cfg.positions.map((p) => x.rates[p]!), x.penalty]);
  report[metric] = { ...s, ci95: { positions: Object.fromEntries(cfg.positions.map((p, i) => [p, ci[i]])), penalty: ci.at(-1) } };
  console.log(`\n${metric}`);
  console.log(cfg.positions.map((p, i) => `  pos ${String(p).padStart(2)}: ${pct(s.rates[p]!)}%  [${pct(ci[i]![0])}, ${pct(ci[i]![1])}]`).join("\n"));
  console.log(`  middle penalty: ${pct(s.penalty)} pts  [${pct(ci.at(-1)![0])}, ${pct(ci.at(-1)![1])}]`);
}

if (stage === "baseline") {
  const penalty = (report.keyPass as { penalty: number }).penalty * 100;
  const triggered = penalty >= cfg.analysis.followUpTriggerPoints;
  report.followUpTriggered = triggered;
  console.log(`\nfollow-up trigger (penalty ≥ ${cfg.analysis.followUpTriggerPoints} pts): ${triggered ? "YES" : "no"}`);
} else if (stage === "checklist" || stage === "paragraph") {
  const base = table(readJsonl<Score>(join(RESULTS_DIR, "baseline", "scores.jsonl")), "keyPass");
  const cur = table(scores, "keyPass");
  const diff = (ids: string[]) => cfg.positions.map((p) => mean(ids.map((id) => (cur.get(id)?.get(p) ?? NaN) - (base.get(id)?.get(p) ?? NaN))));
  const d = diff(taskIds);
  const ci = bootstrap(taskIds, diff, (x) => x);
  report.vsBaseline = Object.fromEntries(cfg.positions.map((p, i) => [p, { diff: d[i], ci95: ci[i] }]));
  console.log(`\nkeyPass change vs baseline (paired by task)`);
  console.log(cfg.positions.map((p, i) => `  pos ${String(p).padStart(2)}: ${pct(d[i]!)} pts  [${pct(ci[i]![0])}, ${pct(ci[i]![1])}]`).join("\n"));
}

const failures = scores.reduce<Record<string, number>>((m, s) => ((m[s.outcome] = (m[s.outcome] ?? 0) + 1), m), {});
report.outcomes = failures;
console.log("\noutcomes:", failures);
writeFileSync(join(RESULTS_DIR, stage, "analysis.json"), JSON.stringify(report, null, 2));
