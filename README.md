# Do newer language models still get lost in the middle?

CS 5090 Project 2. One key requirement is moved through a long TypeScript specification (block 1, 5, 10, 15 or 20 of 20), and the generated code is type-checked and run against tests for that requirement. See `Project2Proposal.pdf`.

## Layout

| Path | What |
| --- | --- |
| `config/study.json` | Model, sampling settings, seeds, positions, timeouts. Freeze after the pilot. |
| `prompts/` | Fixed request wrapper and the two reminder formats. |
| `tasks/<id>/`, `pilot-tasks/<id>/` | `task.json` (signature), `blocks/01..19-*.md`, `key.md`, `reference.ts`, `tests/{general,key}.test.ts`, `mutants/{key,general}-*.ts` |
| `src/` | Prompt builder, model client, code extractor, sandboxed evaluator, CLIs. |
| `docs/` | Task authoring rules (`TASK-AUTHORING.md`), pilot notes (`PILOT.md`) and the AI-use log (`ai-use-log.md`). |
| `results/<stage>/` | `prompts.jsonl`, `generations.jsonl` (raw, append-only), `scores.jsonl`, `analysis.json`. |
| `runs/` | Per-generation working directories (ignored by git; recreated by scoring). |

Tests import the function from `./solution.ts`. A `key-*` mutant must fail the key tests and pass the general tests; a `general-*` mutant must fail the general tests.

## Pipeline

Requires Node 22.23.3, pnpm, uv (for token counting) and Ollama 0.30.8 with `qwen3-coder:30b`. Code runs under `sandbox-exec` (macOS) with network denied and writes limited to its own run directory.

```sh
pnpm install
pnpm validate-tasks                 # reference passes, mutants are caught, variants are identical
pnpm build-prompts --stage pilot    # results/pilot/prompts.jsonl
pnpm count-tokens pilot             # token counts + key token offset with the model tokenizer
pnpm generate --stage pilot         # needs Ollama with qwen3-coder:30b (see config/study.json)
pnpm score --stage pilot
pnpm analyze --stage pilot

pnpm freeze-env                     # records Ollama/model digest/toolchain to config/environment.json
pnpm freeze                         # hashes all protocol inputs to config/freeze-manifest.json
pnpm generate --stage baseline      # refuses to run if any frozen input changed (pnpm freeze --check)
pnpm score --stage baseline && pnpm analyze --stage baseline && pnpm plot
```

Stages: `pilot` (pilot-tasks, 1 seed), `baseline` (3 seeds), `checklist` and `paragraph` (1 seed, only if the baseline penalty is at least 5 points). The baseline penalty was −6.7 points, so the reminder stages were not run.

## Results

`results/baseline/` holds the study record: `generations.jsonl` (raw model outputs), `scores.jsonl`, `analysis.json` (rates, middle penalty, bootstrap CIs) and `token-counts.jsonl`. The figure is `results/figures/position-curve.svg` (PNG copy alongside).

Scoring and analysis can be rerun from the saved generations without Ollama:

```sh
pnpm score --stage baseline && pnpm analyze --stage baseline && pnpm plot
```

Generation itself is not exactly reproducible: Ollama does not return identical outputs for the same seed and prompt.

## Post-hoc analyses

Added after the results were in; not part of the frozen protocol. They read the saved generations and scores and change nothing in `results/baseline/` except writing the breakdown files.

```sh
node posthoc/rescore-missing-export.ts --stage baseline   # adds a missing `export` and re-scores -> results/baseline-exportfix/scores.jsonl
pnpm analyze --stage baseline-exportfix
node posthoc/breakdown.ts --stage baseline                # outcomes, compile errors, per-task table, repeats, ignored vs attempted
node posthoc/breakdown.ts --stage baseline-exportfix

# follow-up: why did block 1 do worst? (design in docs/FRONT-FOLLOWUP.md; needs Ollama)
node posthoc/front-followup.ts generate   # blocks 1, 2, 4 x 3 new seeds -> results/front-followup/
node posthoc/front-followup.ts score
node posthoc/front-followup.ts report

# does the key rule coming before/after the block it depends on matter? (no new generations)
python3 posthoc/dependency.py              # -> results/dependency-analysis.json

# same frozen tasks, prompts, seeds and scoring on two more models (needs Ollama)
# models: gpt-oss-20b (gpt-oss:20b, low reasoning, 6,144 output tokens), deepseek-coder-v2-16b
node posthoc/models.ts generate --model gpt-oss-20b   # -> results/models/gpt-oss-20b/
node posthoc/models.ts score --model gpt-oss-20b
node posthoc/models.ts report --model gpt-oss-20b
node posthoc/plot-models.ts                           # -> results/figures/position-curve-models.svg (all three models)
```

Gates: `pnpm typecheck`, `pnpm test`, `pnpm validate-tasks`.

## AI use

I designed the study and wrote the tasks. Claude Code wrote the code. The log is [`docs/ai-use-log.md`](docs/ai-use-log.md).
