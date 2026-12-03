# Task authoring rules

Every task (main `tasks/T..` and pilot `pilot-tasks/P..`) follows the layout of `pilot-tasks/P01-room-booking/` and these rules. They exist so that the only thing that changes between prompt variants is where the key requirement sits.

## Files

- `task.json`: `id` (same as folder name), `title`, `category` (`validation` | `scheduling` | `transformation` | `aggregation`), `functionName`, `signature` (exported types + one exported function declaration, shown to the model verbatim).
- `blocks/01-<slug>.md` … `blocks/19-<slug>.md`: the 19 surrounding documentation blocks, in their fixed relative order. Each starts with a `## Heading`.
- `key.md`: the key requirement, one `## Heading` plus one short paragraph (40 to 90 words).
- `reference.ts`: a correct implementation that exports exactly what `signature` declares.
- `tests/general.test.ts`, `tests/key.test.ts`: `node:test` + `node:assert/strict`. Import **only the function** from `./solution.ts`; import any types with `import type { … } from "./reference.ts"` (a model that forgets to export an interface must not fail to compile because of the tests).
- `mutants/key-<slug>.ts`: the natural implementation a competent developer writes **without** reading `key.md`. Required.
- `mutants/general-<slug>.ts`: optional, violates one general requirement.

## The key requirement

1. **Not the default.** A competent implementation that never saw `key.md` must fail at least one key test (this is the `key-*` mutant). Pick a specific, plausible business rule, not a convention most developers would follow anyway.
2. **Stated once, clearly.** It appears only in `key.md`. No other block, the signature, type names, parameter names or examples may state, hint at, or contradict it. Other blocks may describe the same area of behaviour in terms that are neutral about the rule.
3. **Fair.** Someone who reads the whole spec carefully can implement it with certainty. No trick wording.
4. **Self-contained.** Moving it to any of the 20 positions reads naturally (no "as described above/below", no references to block numbers).

## The surrounding blocks

- 19 blocks, each 1,700 to 2,200 characters (about 400 tokens), plausible project documentation for the same fictional codebase: overview, domain terms, data model, other functional requirements, edge cases, error handling, purity, performance, callers, history, style, testing, operations, etc.
- Around 6 to 9 blocks contain real functional requirements that the general tests check. The rest are context.
- No block may refer to another block by position ("the next section"). No contradictions.
- Whole prompt (from `pnpm build-prompts` + `count_tokens.py`) should be **7,600 to 8,400 tokens**.

## Tests

- `key.test.ts`: 3 to 6 tests, each exercising the key rule. The reference passes all; the `key-*` mutant fails at least one, ideally most.
- `general.test.ts`: 8 to 14 tests covering the other requirements. **They must pass for both the reference and the `key-*` mutant**: avoid any input whose expected output depends on the key rule.
- Only exported names from `signature` are used. No external packages, no timers, no network, no randomness, deterministic.
- Code must compile under TypeScript `strict`.

## Checking a task

```sh
pnpm validate-tasks --only <id>
pnpm build-prompts --stage baseline --only <id> --out runs/_tok/<id>.jsonl   # --stage pilot for P.. tasks
uv run -q scripts/count_tokens.py --prompts runs/_tok/<id>.jsonl
```
