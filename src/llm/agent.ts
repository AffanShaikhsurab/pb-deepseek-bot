/** Escalation path: holds its own client and applies per-request overrides. */
import OpenAI from "openai";

import { MODEL } from "./client.js";
import { CONF_MODEL, RECOMMENDED_MAX_TOKENS } from "./const.js";

export class SupportAgent {
  client: OpenAI;

  constructor(apiKey: string) {
    this.client = new OpenAI({
      apiKey,
      baseURL: "https://api.deepseek.com",
    });
  }

  async escalate(question: string, cfg: Record<string, string> = {}): Promise<string> {
    const args: Record<string, unknown> = {
      max_tokens: RECOMMENDED_MAX_TOKENS,
      messages: [{ role: "user", content: question }],
    };

    // subscript: model assigned via bracket key, then splat into create
    if (cfg[CONF_MODEL] !== undefined) {
      args["model"] = cfg[CONF_MODEL];
    } else {
      args["model"] = MODEL;
    }

    // splat_source
    const res = await this.client.chat.completions.create({
      ...(args as unknown as OpenAI.Chat.ChatCompletionCreateParamsNonStreaming),
    });
    return res.choices[0]?.message?.content ?? "";
  }
}
