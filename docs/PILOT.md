# Pilot (2026-11-27)

Three pilot tasks (`pilot-tasks/P01..P03`), all five positions, one generation each = 15 generations. Pilot tasks are not part of the main analysis. Raw outputs: `results/pilot/`.

## Configuration checked

- Ollama 0.30.8, `qwen3-coder:30b` (Q4_K_M GGUF, digest `06c1097efce0…`), 100% GPU, 19 GB loaded, context window 16,384.
- Prompt token counts reported by Ollama (7,765 / 7,918 / 7,994) match the Hugging Face tokenizer counts from `scripts/count_tokens.py` exactly, so no prompt was truncated.
- Generation time: median 10.4 s, max 13.0 s per generation (147 s total). Longest output 605 tokens, well under the 2,048 limit. Estimated main run: 300 generations ≈ 55 min; follow-up 200 ≈ 35 min.

## Outcomes

Key requirement satisfied in 4 of 15 generations; 14 of 15 compiled. Neither floor nor ceiling, so the main study can detect a position effect in either direction. Failures were genuine model behaviour (ignored short-word rule, wrong gap arithmetic, threshold applied after discount, type declarations omitted).

## Revisions made because of the pilot (before freezing)

1. **Key rules must not be default behaviour.** The first P01 key rule ("touching appointments don't conflict") matches a standard overlap check, so it could not distinguish reading from not reading the rule. Replaced with a 10-minute gap rule, and made "a natural implementation without the key rule fails the key tests" a validated requirement for every task (`mutants/key-*.ts`).
2. **Tests take types from the reference.** One output failed to compile only because it did not export an interface the tests imported. Tests now import only the function from the generated module and import types from `reference.ts` (type-only, erased at runtime). A module that omits type declarations it uses itself still fails to compile, as specified.
3. **Model client uses Ollama's native API** so the context window can be set explicitly (the default would truncate ~8k-token prompts).
4. **Sampling settings stated explicitly:** `top_k = 20` and `repeat_penalty = 1.05` are this model's Ollama defaults; they are now written in `config/study.json` alongside the proposal's temperature 0.6 / top-p 0.95 / 2,048 tokens.

## Known limitation

Ollama accepts the seed, but repeated requests with the same seed and prompt did not produce identical outputs (prompt caching changes numerics). Seeds are recorded; outputs are not bit-reproducible. The raw outputs are preserved and are the record of the study.
