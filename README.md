# pb-deepseek-bot

Owned **agent_only** fixture for Patchbase. A minimal bot that calls
`chat.completions.create` through the `openai` npm package against DeepSeek's
OpenAI-compatible API (`baseURL: "https://api.deepseek.com"`), pinning the
legacy V3.2-era alias `deepseek-chat`.

## Why this exists

DeepSeek's changelog announced that `deepseek-chat` and `deepseek-reasoner`
would be discontinued after **2026-07-24**, with migration to explicit V4 ids
(`deepseek-v4-flash` / `deepseek-v4-pro`). There is **no official codemod** —
the tool registry classifies this as `platform: deepseek`,
`change_class: resource_retired`, `strategy: agent_only`.

Patchbase anchors match this consumer via:

- npm package `openai`
- base URL host `api.deepseek.com`

(Bedrock consumers use model id `deepseek.v3.2` on Mantle/Runtime; this repo
also exports `BEDROCK_LEGACY_MODEL = "deepseek.v3.2"` so that string is visible
to matchers / agents, while the live call path stays on the DeepSeek API.)

## Five shapes (mirror of pb-support-bot)

Same shape inventory as Demo 3's temperature fixture, but the resource under
test is the **model id**, not a rejected sampling parameter:

| shape | where |
|---|---|
| `literal` | `src/llm/const.ts` — `LEGACY_MODEL = "deepseek-chat"` |
| `kwarg` | `src/llm/client.ts` — `model: MODEL` on `chat.completions.create` |
| `dict_pair` | `src/llm/params.ts` — `model` in an object literal spread into the call |
| `subscript` | `src/llm/agent.ts` — `args["model"] = …` then splat |
| `splat_source` | `src/llm/params.ts` and `src/llm/agent.ts` — the calls themselves |

## Tests

The suite asserts **structure** (a non-empty `model` string was sent to
`chat.completions.create`) and stays green **before and after** an agent
renames `deepseek-chat` → `deepseek-v4-flash`. It does **not** hard-assert the
legacy alias, so the agent can change the pin without breaking CI.

No real API keys. Tests use a mock client.

```bash
npm install
npm test
```

npm + package-lock only.
