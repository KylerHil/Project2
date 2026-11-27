import type { StudyConfig } from "./config.ts";

export interface ChatResult {
  text: string;
  finishReason: string | null;
  promptTokens: number | null;
  completionTokens: number | null;
  servedModel: string | null;
  elapsedMs: number;
  evalMs: number | null;
}

/** Thrown when no model output was received (eligible for a logged retry). */
export class TransportError extends Error {}

/**
 * One fresh-context chat completion via Ollama's native /api/chat. The native API is used (not the
 * OpenAI-compatible one) because it lets us set num_ctx explicitly; Ollama's default context window is
 * smaller than our prompts and would truncate them silently.
 */
export async function chat(cfg: StudyConfig, prompt: string, seed: number): Promise<ChatResult> {
  const started = Date.now();
  let res: Response;
  try {
    res = await fetch(`${cfg.model.baseUrl}/api/chat`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      signal: AbortSignal.timeout(cfg.generation.requestTimeoutMs),
      body: JSON.stringify({
        model: cfg.model.servedName,
        messages: [{ role: "user", content: prompt }],
        stream: false,
        keep_alive: "30m",
        options: {
          temperature: cfg.generation.temperature,
          top_p: cfg.generation.topP,
          top_k: cfg.generation.topK,
          repeat_penalty: cfg.generation.repeatPenalty,
          num_predict: cfg.generation.maxTokens,
          num_ctx: cfg.generation.contextWindow,
          seed,
        },
      }),
    });
  } catch (err) {
    throw new TransportError(`request failed: ${(err as Error).message}`);
  }
  if (!res.ok) throw new TransportError(`HTTP ${res.status}: ${await res.text()}`);
  const body = (await res.json()) as {
    model?: string;
    message?: { content?: string };
    done_reason?: string;
    prompt_eval_count?: number;
    eval_count?: number;
    eval_duration?: number;
  };
  if (typeof body.message?.content !== "string") {
    throw new TransportError(`no completion in response: ${JSON.stringify(body).slice(0, 500)}`);
  }
  return {
    text: body.message.content,
    finishReason: body.done_reason ?? null,
    promptTokens: body.prompt_eval_count ?? null,
    completionTokens: body.eval_count ?? null,
    servedModel: body.model ?? null,
    elapsedMs: Date.now() - started,
    evalMs: body.eval_duration ? Math.round(body.eval_duration / 1e6) : null,
  };
}
