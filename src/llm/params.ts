/** Shared request builder, used by callers that already hold a client. */
import type OpenAI from "openai";

import { MODEL } from "./client.js";
import { CONF_MODEL, RECOMMENDED_MAX_TOKENS } from "./const.js";

export interface TicketConfig {
  maxTokens?: number;
  /** Optional overrides keyed by CONF_* names (dict_pair source). */
  sampling?: Record<string, string | number>;
}

export async function answerWithParams(
  client: OpenAI,
  question: string,
  cfg: TicketConfig = {},
): Promise<string> {
  // dict_pair: model lives in an object literal that is spread into the call
  const params = {
    model: (cfg.sampling?.[CONF_MODEL] as string | undefined) ?? MODEL,
    max_tokens: cfg.maxTokens ?? RECOMMENDED_MAX_TOKENS,
    messages: [{ role: "user" as const, content: question }],
  };
  // splat_source
  const res = await client.chat.completions.create({ ...params });
  return res.choices[0]?.message?.content ?? "";
}
