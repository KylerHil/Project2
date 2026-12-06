# Follow-up: why did position 1 do worst? (post-hoc, 2026-12-04)

Not part of the frozen protocol. Planned after the baseline results, written down before any follow-up generation was run. Code: `posthoc/front-followup.ts`. Results: `results/front-followup/`.

## Question

In the baseline the key rule did worst at block 1 (45.0%, vs 50.0% at block 5 and 60.0% at block 10). Two explanations fit that:

- **A. First-block effect.** Whatever comes first in the spec is read as a preamble and gets less weight, no matter what it says.
- **B. Rule before its context.** At block 1 the rule comes before the overview, glossary and data model that define the terms it uses, so the model reads it before it knows what it applies to.

## Design

Same 20 tasks, prompt template, model, sampling settings and scoring as the baseline (the freeze manifest is checked before running). Every task's spec starts with `01-overview`, `02-glossary` and `03-data-model` (or that task's equivalent), so:

| Key position | What comes before the key rule |
|---|---|
| 1 | nothing (replicates the baseline condition) |
| 2 | the overview only |
| 4 | overview, glossary and data model |

3 generations per task and position with new seeds 505, 606 and 707: 180 generations. Generation order is shuffled with a recorded seed.

## Predictions

Metric: key pass, strict scoring, averaged over repeats then tasks, with a task-level bootstrap (10,000 resamples, seed 5090) for each position and for the paired differences 2 − 1 and 4 − 1.

- If **A** is right: positions 2 and 4 both beat position 1 by a similar amount.
- If **B** is right: position 4 beats position 1, and position 2 stays close to position 1.
- If neither: the three positions come out about the same, and position 1 may not replicate as the lowest.

With 20 tasks the intervals will be wide (about ±18 points per position in the baseline), so this can point toward an explanation but not settle it. The export-fixed score (same rule as `posthoc/rescore-missing-export.ts`) is reported alongside, because missing exports were most common at blocks 1 and 5.

## Results (added after the run)

180 generations, all completed; one timeout (T06 at block 2). Full numbers: `results/front-followup/report.json`.

| | Block 1 | Block 2 | Block 4 | 2 − 1 | 4 − 1 |
|---|---|---|---|---|---|
| Key pass, strict | 50.0% [31.7, 66.7] | 48.3% [30.0, 66.7] | 46.7% [28.3, 65.0] | −1.7 [−18.3, 16.7] | −3.3 [−15.0, 8.3] |
| Key pass, export-fixed | 60.0% [40.0, 78.3] | 56.7% [36.7, 75.0] | 56.7% [36.7, 75.0] | −3.3 [−18.3, 13.3] | −3.3 [−16.7, 10.0] |

| Counts (of 60) | Block 1 | Block 2 | Block 4 |
|---|---|---|---|
| Compile errors | 12 | 6 | 14 |
| Missing export | 10 | 6 | 12 |
| Ignored (compiled, no trace of the rule) | 10 | 15 | 10 |
| Attempted (rule present, key tests fail) | 12 | 10 | 13 |

Neither prediction held: blocks 2 and 4 did not beat block 1. Block 1 came out at 50.0% on new seeds (45.0% in the baseline), so part of the baseline dip looks like noise. All three early positions sit near the baseline's block 5 (50.0%) and below blocks 10–20 (57–62%), which points, weakly, at the start of the prompt as a whole rather than block 1 or missing context.
