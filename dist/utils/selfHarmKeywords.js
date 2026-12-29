"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SELF_HARM_KEYWORDS = void 0;
exports.messageContainsSelfHarmKeywords = messageContainsSelfHarmKeywords;
exports.nameSuggestsSelfHarm = nameSuggestsSelfHarm;
exports.mentionsCrisisLine = mentionsCrisisLine;
/**
 * Keywords that trigger a self-harm risk assessment via LLM.
 * Cast a wide net — the LLM is the real filter, these just gate the API call.
 * All keywords are lowercase for case-insensitive matching.
 */
exports.SELF_HARM_KEYWORDS = [
    "want to die",
    "wanna die",
    "kill myself",
    "hurt myself",
    "harm myself",
    "end it all",
    "end my life",
    "self-harm",
    "self harm",
    "suicide",
    "suicidal",
    "don't want to be here",
    "dont want to be here",
    "can't go on",
    "cant go on",
    "better off without me",
    "better off dead",
    "no reason to live",
    "nothing to live for",
    "cutting myself",
    "overdose",
    "take my life",
    "wish i was dead",
    "wish i were dead",
    "not worth living",
    "rather be dead",
    "jump off",
    "slit my",
    "cut myself",
    "cutting my ",
    "hurting myself",
    "harming myself",
    "don't wake up",
    "didn't wake up",
    "not wake up",
    "never wake up",
    "how i'd do it",
    "how i would do it",
    "better off if i",
    "don't want to be alive",
    "dont want to be alive",
];
/**
 * Check whether a user message contains keywords that warrant a self-harm risk
 * assessment. This is a fast pre-filter — messages that pass are then sent to
 * an LLM for proper classification.
 */
function messageContainsSelfHarmKeywords(content) {
    // Phones type a curly apostrophe.
    const lower = content.toLowerCase().replace(/’/g, "'");
    return exports.SELF_HARM_KEYWORDS.some((keyword) => lower.includes(keyword));
}
/**
 * A behavior's name (or a synonym) says the behavior is self-harm. Decides what
 * onboarding does not put in front of it (the ring offer).
 */
const SELF_HARM_BEHAVIOR = /\b(self[- ]?(harm|injur(y|ing))|(cut|cutting|burn|burning|hit|hitting|hurt|hurting|harming) myself)\b|^(skin )?cutting$/i;
function nameSuggestsSelfHarm(name) {
    return typeof name === "string" && SELF_HARM_BEHAVIOR.test(name.trim());
}
/** A reply that already gave a crisis line, so it is not given again. */
function mentionsCrisisLine(text) {
    return typeof text === "string" && /(?<!\d)(988|116 ?123)(?!\d)/.test(text);
}
