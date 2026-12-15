/**
 * The two model streams Impulse runs on. Change a model here, nowhere else.
 *
 * - openai: every text conversation (all session types) and the full-size
 *   background calls on the server (extraction, sweeps, reviewers).
 * - openaiSmall: the same stream's quick calls: the record judge, the reply
 *   after a tool result, and side calls (classifiers, short rewrites).
 * - claude: every voice call. It is a setting on the ElevenLabs agents, not a
 *   per-request value, so changing it here takes effect only after
 *   `npx ts-node src/scripts/syncElevenLabsAgentLlm.ts` in impulse-functions.
 */
export const LLM_STREAMS = {
  openai: "gpt-6.1-terra",
  openaiSmall: "gpt-5.6-luna",
  claude: "claude-sonnet-5",
} as const;

export type LLMStream = keyof typeof LLM_STREAMS;
