# CLAUDE.md

CS 5090 Project 2: a lost-in-the-middle study on code generation. One key requirement moves through a 20-block TypeScript spec, and the generated code is scored by type-checking it and running it against tests. Read `README.md` for the layout and the pipeline.

## Rules

- **The protocol is frozen.** Don't edit `tasks/`, `prompts/`, `src/`, `scripts/`, `config/study.json`, `config/environment.json`, `package.json`, `pnpm-lock.yaml` or `tsconfig.json` without asking first. Any change breaks `pnpm freeze --check`.
- **`results/baseline/` is the study record.** Never hand-edit it. `generations.jsonl` is raw model output and is append-only.
- **New analyses go in `posthoc/`.** They write to their own stage, such as `results/baseline-exportfix/`, and are labelled post-hoc everywhere they are reported.
- **Run directories go in `runs/`.** Don't put them in a temp folder.
- **Don't commit.** I commit myself.
- **AI-use log (`docs/ai-use-log.md`).** Add a row only for a meaningful interaction: one that saved real time, was wrong, needed a fix, or shaped a decision. 

## Commands

- Gates: `pnpm typecheck`, `pnpm test`, `pnpm validate-tasks`
- Re-score without Ollama: `pnpm score --stage baseline && pnpm analyze --stage baseline && pnpm plot`

## Writing

The report and slides are in first person, in plain language. Report results honestly, including findings that contradict the prediction. The baseline penalty was −6.7, which means the middle did *better* than the ends.
