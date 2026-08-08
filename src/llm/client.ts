/** One-shot ticket answering via DeepSeek's OpenAI-compatible API. */
import OpenAI from "openai";

import { LEGACY_MODEL, RECOMMENDED_MAX_TOKENS } from "./const.js";

/** Pinned legacy alias — the string Patchbase agent_only should rename. */
export const MODEL = "deepseek-chat";

export function createClient(apiKey: string): OpenAI {
  return new OpenAI({
    apiKey,
    baseURL: "https://api.deepseek.com",
  });
}

export async function answerTicket(apiKey: string, question: string): Promise<string> {
  const client = createClient(apiKey);
  // kwarg shape: model property on chat.completions.create
  const res = await client.chat.completions.create({
    model: MODEL,
    max_tokens: RECOMMENDED_MAX_TOKENS,
    messages: [{ role: "user", content: question }],
  });
  return res.choices[0]?.message?.content ?? "";
}

/** Re-export so callers that only import client get the same pin. */
export { LEGACY_MODEL };
