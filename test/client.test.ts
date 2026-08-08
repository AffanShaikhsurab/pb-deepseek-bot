import assert from "node:assert/strict";
import { test } from "node:test";

import type OpenAI from "openai";

import { MODEL } from "../src/llm/client.js";
import { SupportAgent } from "../src/llm/agent.js";
import { BEDROCK_LEGACY_MODEL, CONF_MODEL, LEGACY_MODEL } from "../src/llm/const.js";
import { answerWithParams } from "../src/llm/params.js";

/**
 * Structure-only tests: green BEFORE and AFTER an agent renames the model id.
 * Do not hard-assert MODEL === "deepseek-chat" — agent_only may swap it to
 * deepseek-v4-flash (or another current DeepSeek id) while these stay green.
 */
function fakeClient(sent: Record<string, unknown>[]): OpenAI {
  return {
    chat: {
      completions: {
        create: async (body: Record<string, unknown>) => {
          sent.push(body);
          return {
            choices: [{ message: { content: "ok", role: "assistant" } }],
          };
        },
      },
    },
  } as unknown as OpenAI;
}

test("exports a non-empty model pin and config keys", () => {
  assert.equal(typeof MODEL, "string");
  assert.ok(MODEL.length > 0);
  assert.equal(CONF_MODEL, "model");
  assert.equal(typeof LEGACY_MODEL, "string");
  assert.equal(BEDROCK_LEGACY_MODEL, "deepseek.v3.2");
});

test("answerWithParams sends a chat.completions.create payload", async () => {
  const sent: Record<string, unknown>[] = [];
  const answer = await answerWithParams(fakeClient(sent), "hello", { maxTokens: 32 });
  assert.equal(answer, "ok");
  assert.equal(sent.length, 1);
  assert.equal(typeof sent[0].model, "string");
  assert.ok((sent[0].model as string).length > 0);
  assert.equal(sent[0].max_tokens, 32);
  assert.deepEqual(sent[0].messages, [{ role: "user", content: "hello" }]);
});

test("SupportAgent.escalate sends a chat.completions.create payload", async () => {
  const sent: Record<string, unknown>[] = [];
  const agent = new SupportAgent("sk-not-used");
  Object.assign(agent, { client: fakeClient(sent) });
  const answer = await agent.escalate("please escalate");
  assert.equal(answer, "ok");
  assert.equal(sent.length, 1);
  assert.equal(typeof sent[0].model, "string");
  assert.ok((sent[0].model as string).length > 0);
  assert.equal(sent[0].max_tokens, 64);
});
