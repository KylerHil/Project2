/**
 * Deterministic code extraction. Frozen before any study output is seen.
 *  - exactly one fenced block            -> its contents
 *  - no fences at all                    -> the whole response (the "requested code")
 *  - more than one block / unclosed fence -> failure
 */
export type ExtractResult =
  | { ok: true; code: string; mode: "fenced" | "raw" }
  | { ok: false; reason: "empty" | "multiple_blocks" | "unclosed_fence" };

const FENCE_LINE = /^\s*```/;

export function extractCode(response: string): ExtractResult {
  const lines = response.replace(/\r\n/g, "\n").split("\n");
  const fenceIdx = lines.flatMap((l, i) => (FENCE_LINE.test(l) ? [i] : []));
  if (fenceIdx.length === 0) {
    const code = response.trim();
    return code ? { ok: true, code, mode: "raw" } : { ok: false, reason: "empty" };
  }
  if (fenceIdx.length % 2 === 1) return { ok: false, reason: "unclosed_fence" };
  if (fenceIdx.length > 2) return { ok: false, reason: "multiple_blocks" };
  const code = lines.slice(fenceIdx[0]! + 1, fenceIdx[1]).join("\n").trim();
  return code ? { ok: true, code, mode: "fenced" } : { ok: false, reason: "empty" };
}
