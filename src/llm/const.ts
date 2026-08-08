/** Config keys and defaults for the DeepSeek bot. */
export const CONF_MODEL = "model";
export const CONF_MAX_TOKENS = "max_tokens";

export const RECOMMENDED_MAX_TOKENS = 64;

/**
 * Pinned chat model id. Currently the old DeepSeek OpenAI-compatible alias
 * `deepseek-chat` (V3.2-era). Patchbase should migrate callers to the Bedrock
 * id `deepseek.v3.2`.
 *
 * NOTE: do not name this LEGACY_MODEL / DEPRECATED_MODELS — Patchbase treats
 * those identifiers as owner migration tracking and never-touch (§18.2).
 */
export const PINNED_CHAT_MODEL = "deepseek-chat";

/** AWS Bedrock DeepSeek V3.2 model id (Converse / Invoke / Mantle). */
export const BEDROCK_V32_MODEL = "deepseek.v3.2";
