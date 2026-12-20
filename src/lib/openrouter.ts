const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const TIMEOUT_MS = 60_000;

/**
 * Priority-ordered free models on OpenRouter.
 * Tried in sequence; first successful 2xx response wins.
 * These are server-side only — never sent to the client.
 */
const FALLBACK_MODELS = [
  "qwen/qwen3-coder:free",
  "qwen/qwen3-next-80b-a3b-instruct:free",
  "liquid/lfm-2.5-1.2b-thinking:free",
  "qwen/qwen3-4b:free",
  "nvidia/llama-nemotron-embed-vl-1b-v2:free",
  "stepfun/step-3.5-flash:free",
  "arcee-ai/trinity-large-preview:free",
  "nvidia/nemotron-3-nano-30b-a3b:free",
];

export type OpenRouterResult = {
  response: Response;
  /** The actual upstream model that succeeded — keep server-side only. */
  usedModel: string;
};

type Payload = Record<string, unknown> & { messages: unknown[] };

async function callModel(
  apiKey: string,
  model: string,
  payload: Payload,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    return await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://zerly.tinobritty.in",
        "X-Title": "Zerly AI Platform",
      },
      // Strip any model key from the caller; we control model selection here
      body: JSON.stringify({ ...payload, model }),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Forward a chat-completion payload to OpenRouter, automatically trying
 * each model in FALLBACK_MODELS until one succeeds (2xx).
 *
 * Throws only when every model has been exhausted.
 */
export async function forwardToOpenRouter(payload: Payload): Promise<OpenRouterResult> {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is not configured.");
  }

  let lastError: unknown;

  for (const model of FALLBACK_MODELS) {
    try {
      const response = await callModel(apiKey, model, payload);

      if (response.ok) {
        return { response, usedModel: model };
      }

      // Hard client error (4xx != 429) — no point retrying other models
      if (response.status >= 400 && response.status < 500 && response.status !== 429) {
        return { response, usedModel: model };
      }

      // 429 or 5xx — move to next model
      console.warn(`[openrouter] model=${model} returned ${response.status}, trying next`);
    } catch (err) {
      lastError = err;
      if (err instanceof Error && err.name === "AbortError") {
        console.warn(`[openrouter] model=${model} timed out, trying next`);
      } else {
        console.warn(`[openrouter] model=${model} fetch error:`, err);
      }
    }
  }

  throw lastError ?? new Error("All upstream models failed");
}

