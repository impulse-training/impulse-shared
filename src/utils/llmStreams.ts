/**
 * The two model streams Impulse runs on. Change a model here, nowhere else.
 *
 * - openai: every text conversation (all session types) and the full-size
 *   background calls on the server (extraction, sweeps, reviewers). The small
 *   side calls stay on gpt-5.4-mini: there is no smaller model in this family.
 * - claude: every voice call. It is a setting on the ElevenLabs agents, not a
 *   per-request value, so changing it here takes effect only after
 *   `npx ts-node src/scripts/syncElevenLabsAgentLlm.ts` in impulse-functions.
 */
export const LLM_STREAMS = {
  openai: "gpt-6.1-terra",
  claude: "claude-sonnet-5",
} as const;

export type LLMStream = keyof typeof LLM_STREAMS;
