/** Config keys and defaults for the DeepSeek bot. */
export const CONF_MODEL = "model";
export const CONF_MAX_TOKENS = "max_tokens";

export const RECOMMENDED_MAX_TOKENS = 64;

/**
 * Legacy V3.2-era API alias. DeepSeek announced retirement of `deepseek-chat`
 * (and `deepseek-reasoner`) after 2026-07-24; migrate to `deepseek-v4-flash`
 * (or `deepseek-v4-pro`) — docs describe the change, no official codemod.
 */
export const LEGACY_MODEL = "deepseek-chat";

/**
 * Bedrock Mantle / Runtime model id for DeepSeek V3.2. Included so matchers
 * that key off Bedrock ids can see a consumer that still pins the old
 * generation; agent_only should migrate callers off this string too.
 */
export const BEDROCK_LEGACY_MODEL = "deepseek.v3.2";
