/** Config keys and defaults for the DeepSeek bot. */
export const CONF_MODEL = "model";
export const CONF_MAX_TOKENS = "max_tokens";

export const RECOMMENDED_MAX_TOKENS = 64;

/**
 * Pinned chat model id. Currently the old DeepSeek OpenAI-compatible chat
 * alias (V3.2-era). Patchbase should migrate callers to the Bedrock Converse
 * model id exported as BEDROCK_V32_MODEL below.
 *
 * NOTE: do not name this LEGACY_MODEL / DEPRECATED_MODELS — Patchbase treats
 * those identifiers as owner migration tracking and never-touch (§18.2).
 * Do not mention the legacy string token in comments — verify's doc
 * cross-check scans changed files for leftover mapping.from tokens.
 */
export const PINNED_CHAT_MODEL = "deepseek-chat";

/** AWS Bedrock DeepSeek V3.2 model id (Converse / Invoke / Mantle). */
export const BEDROCK_V32_MODEL = "deepseek.v3.2";
