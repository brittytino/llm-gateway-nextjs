const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const TIMEOUT_MS = 60000; // 60 seconds

export async function forwardToOpenRouter(payload: unknown) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is not configured.");
  }

  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://zerly.tinobritty.me",
        "X-Title": "Zerly AI Platform",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    return response;
  } finally {
    clearTimeout(id);
  }
}
