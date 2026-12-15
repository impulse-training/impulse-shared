/**
 * Matching for masked behavior names.
 *
 * Masking hides a behavior's name until the user passes Face ID. It only works
 * if we can actually *find* the name in free text — and the text we search is
 * mostly LLM-authored prose, which almost never uses the stored name verbatim.
 * A behavior called "Picking nose" gets written as "nose-picking", "picking my
 * nose", "you picked your nose".
 *
 * The original approach was a literal alternation over the name plus a list of
 * synonyms generated at behavior creation. That makes privacy depend on a model
 * having enumerated every surface form up front: a real recap leaked
 * "nose-picking" past a masked "Picking nose" whose synonym list did contain
 * "nose picking" — the hyphen alone was enough.
 *
 * So matching is fuzzy by construction. Each term expands to a pattern that
 * tolerates the three things that actually vary:
 *
 *  - **Separators.** Words may be joined by any run of whitespace, hyphens,
 *    slashes, dots or quotes, or by nothing at all ("nose picking",
 *    "nose-picking", "nosepicking").
 *  - **Filler words.** Up to two possessives/articles/prepositions may sit
 *    between the words ("picking my nose", "picking at his nose").
 *  - **Inflection.** Each word matches its common inflected forms
 *    ("pick", "picks", "picked", "picking").
 *
 * Two-word terms additionally match in either order, which is what turns
 * "Picking nose" into a matcher for "nose-picking" without anyone writing that
 * down.
 *
 * Synonyms are still valuable — they carry the things morphology can't derive
 * ("porn" for "Pornography", "trichotillomania" for "Hair pulling") — but they
 * no longer have to spell out punctuation and grammar variants.
 *
 * Over-matching is the cheap failure here and under-matching is the expensive
 * one: a spurious dot is a cosmetic bug, a leaked name is the disclosure
 * masking exists to prevent. The patterns lean accordingly: a term also
 * matches as the start of a longer word ("porn" in "pornographic"), but never
 * inside or at the end of one ("popcorn").
 */

/**
 * Terms shorter than this are ignored. A one- or two-character term would match
 * inside unrelated words and shred the text.
 */
export const MIN_MASKABLE_TERM_LENGTH = 3;

/**
 * Separator run between words: any stretch of non-alphanumeric characters, or
 * nothing at all. Deliberately every punctuation mark rather than a hand-picked
 * set — the leak that prompted this was a single hyphen, and there is no reason
 * to think the next one won't be a slash, an ellipsis or a curly quote.
 */
const SEPARATOR = "[^\\p{L}\\p{N}]*";

/** Words that may sit between the words of a term without changing its sense. */
const FILLER_WORDS = [
  "my",
  "your",
  "his",
  "her",
  "their",
  "our",
  "its",
  "the",
  "a",
  "an",
  "at",
  "on",
  "of",
  "out",
  "to",
  "some",
  "any",
  "more",
];

/**
 * Gap between two words of a term: separators, then up to two filler words each
 * followed by separators. Bounded repetition — an unbounded `(?:x|y)*` over
 * alternatives backtracks badly on near-misses.
 */
const GAP = `${SEPARATOR}(?:(?:${FILLER_WORDS.join("|")})${SEPARATOR}){0,2}`;

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Split a term into its words, discarding punctuation. "nose-picking" and
 * "nose picking" normalise to the same two words, so a synonym list that
 * contains both contributes one pattern.
 */
export function splitTermWords(term: string): string[] {
  return term
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

/**
 * Strip a common inflectional suffix to get something close to a stem. Not
 * linguistically correct and doesn't need to be — it only has to land on a
 * prefix shared by the forms we then re-expand.
 */
function stem(word: string): string {
  if (word.length >= 6 && word.endsWith("ing")) return word.slice(0, -3);
  if (word.length >= 5 && word.endsWith("ed")) return word.slice(0, -2);
  // The noun form of an act is often what a behavior gets named — masturbation,
  // rumination — while the coach writes the verb.
  if (word.length >= 7 && /ions?$/.test(word)) return word.replace(/ions?$/, "");
  if (word.length >= 5 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (word.length >= 5 && /(?:s|sh|ch|x|z)es$/.test(word))
    return word.slice(0, -2);
  if (word.length >= 5 && word.endsWith("s") && !word.endsWith("ss"))
    return word.slice(0, -1);
  return word;
}

/**
 * A pattern matching one word and its common inflections. Words that aren't
 * plain letters, or that are too short for stemming to be safe, match
 * literally — "app" must not also match "apps" via a two-letter stem.
 */
function wordPattern(word: string): string {
  if (!/^[a-z]+$/.test(word) || word.length < 4) return escapeRegExp(word);

  let base = stem(word);
  // "picking" stems to "pick", but "stopping" stems to "stopp" — let the
  // doubled consonant be optional so both "stop" and "stopping" match.
  let doubledConsonant = "";
  if (/([bcdfgklmnprtvz])\1$/.test(base)) {
    doubledConsonant = `${base.slice(-1)}?`;
    base = base.slice(0, -1);
  }
  if (base.length < 3) return escapeRegExp(word);

  const SUFFIXES = "e?[sd]|ing|in['’]|ions?";

  // A silent final "e" is dropped before a vowel suffix: masturbate →
  // masturbating, vape → vaping. Match on the shortened stem, but require a
  // suffix so the truncation isn't a word in its own right — "nose" must not
  // leave a bare "nos" lying around to match.
  if (!doubledConsonant && base.length >= 4 && base.endsWith("e")) {
    return `${escapeRegExp(base.slice(0, -1))}(?:${SUFFIXES}|e)`;
  }

  // The bare "e" covers a stem that lost its own: vaping → vap → vape.
  return `${escapeRegExp(base)}${doubledConsonant}(?:${SUFFIXES}|e|)`;
}

/**
 * The last word of a term also matches as the start of a longer word: a
 * masked "Pornography" (synonym "porn") leaked as "pornographic" and would as
 * "pornhub". Only the start: a term inside or at the end of a word ("popcorn",
 * "programming") is still left alone. A word of six letters or more gives up
 * its last letter first, so "pornography" reaches "pornographic". Three-letter
 * words stay whole ("pot" must not eat "potential").
 */
function lastWordPattern(word: string): string {
  const own = wordPattern(word);
  if (!/^[a-z]+$/.test(word) || word.length < 4) return own;
  const prefix = word.length >= 6 ? word.slice(0, -1) : word;
  return `(?:${own}|${escapeRegExp(prefix)}\\p{L}+)`;
}

/** A term's words in sequence, separator- and filler-tolerant. */
function sequencePattern(words: string[]): string {
  return words
    .map((word, i) => (i === words.length - 1 ? lastWordPattern(word) : wordPattern(word)))
    .join(GAP);
}

/**
 * Every pattern a term should match by. Two-word terms also match reversed,
 * which is how "Picking nose" covers "nose picking" and "nose-picking".
 * Longer terms are left in order — permuting them produces noise, not variants.
 */
function patternsForTerm(term: string): string[] {
  const words = splitTermWords(term);
  if (words.length === 0) return [];
  if (words.join("").length < MIN_MASKABLE_TERM_LENGTH) return [];

  const patterns = [sequencePattern(words)];
  if (words.length === 2) {
    patterns.push(sequencePattern([words[1], words[0]]));
  }
  return patterns;
}

/**
 * One case-insensitive regex matching any of `terms` in any of the forms above,
 * or `null` when nothing is maskable. Anchored on a word start, so a term
 * never matches inside or at the end of a longer word.
 */
export function buildMaskedTermRegex(terms: string[]): RegExp | null {
  const patterns = Array.from(
    new Set(terms.flatMap((term) => patternsForTerm(term ?? ""))),
  );
  if (patterns.length === 0) return null;

  // Longest pattern first so a longer phrase wins over a shorter one that is a
  // prefix of it.
  patterns.sort((a, b) => b.length - a.length);
  return new RegExp(`\\b(?:${patterns.join("|")})\\b`, "giu");
}

/** A set of terms that should all be masked the same way. */
export interface MaskedTermGroup {
  /** Caller's handle for this group — a behavior id, typically. */
  id: string;
  /** The name plus any synonyms. */
  terms: string[];
}

/**
 * Compiling these patterns is the slow part (about 5 ms each in the app, paid
 * for every line of text on a screen), and the terms hardly ever change. Every
 * user's terms pass through the server, so the cache is emptied when full.
 */
const compiled = new Map<string, RegExp | null>();
const MAX_COMPILED = 200;

function compiledRegex(terms: string[]): RegExp | null {
  const key = JSON.stringify(terms);
  let regex = compiled.get(key);
  if (regex === undefined) {
    regex = buildMaskedTermRegex(terms);
    if (compiled.size >= MAX_COMPILED) compiled.clear();
    compiled.set(key, regex);
  }
  return regex;
}

/** Where a group's term was found in the text. */
export interface MaskedTermMatch {
  id: string;
  start: number;
  end: number;
  text: string;
}

/**
 * Every masked-term occurrence in `text`, left to right and non-overlapping.
 * When two groups match at the same place the longer match wins, so a specific
 * behavior beats a generic one that happens to share a word.
 */
export function findMaskedTerms(
  text: string,
  groups: MaskedTermGroup[],
): MaskedTermMatch[] {
  if (!text) return [];

  const found: MaskedTermMatch[] = [];
  for (const group of groups) {
    const regex = compiledRegex(group.terms);
    if (!regex) continue;
    // exec, not matchAll: matchAll copies the regex, which compiles it again.
    regex.lastIndex = 0;
    for (let match = regex.exec(text); match; match = regex.exec(text)) {
      found.push({
        id: group.id,
        start: match.index,
        end: match.index + match[0].length,
        text: match[0],
      });
    }
  }

  found.sort((a, b) => a.start - b.start || b.end - a.end);

  const result: MaskedTermMatch[] = [];
  let consumedTo = -1;
  for (const match of found) {
    if (match.start < consumedTo) continue;
    result.push(match);
    consumedTo = match.end;
  }
  return result;
}

/**
 * Split `text` into alternating plain and masked segments, so callers can
 * render each masked span their own way (a coloured dot in the app, a
 * placeholder phrase in push copy) without re-implementing the scan.
 */
export interface MaskedTextSegment {
  text: string;
  /** The group this segment matched, or `null` for untouched text. */
  maskedGroupId: string | null;
}

export function segmentMaskedText(
  text: string,
  groups: MaskedTermGroup[],
): MaskedTextSegment[] {
  const matches = findMaskedTerms(text, groups);
  if (matches.length === 0) return [{ text, maskedGroupId: null }];

  const segments: MaskedTextSegment[] = [];
  let cursor = 0;
  for (const match of matches) {
    if (match.start > cursor) {
      segments.push({
        text: text.slice(cursor, match.start),
        maskedGroupId: null,
      });
    }
    segments.push({ text: match.text, maskedGroupId: match.id });
    cursor = match.end;
  }
  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), maskedGroupId: null });
  }
  return segments;
}

/** A group plus what to write where its terms appear. */
export interface MaskedTermSubstitution extends MaskedTermGroup {
  /** What to write in place of a match — "the red behavior", typically. */
  replacement: string;
}

/**
 * Rewrite every masked term in `text` as its group's replacement.
 *
 * The point of doing this over finished text rather than at each place a name
 * is interpolated is that there is no list of those places to keep correct.
 * Prompt text is assembled from dozens of builders, several of which quote the
 * user, the coach or a tactic's own wording; a name can arrive through any of
 * them, and a builder added next month leaks by simply not knowing.
 */
export function maskTerms(
  text: string,
  groups: MaskedTermSubstitution[],
): string {
  if (!text || groups.length === 0) return text;
  const replacementById = new Map(groups.map((g) => [g.id, g.replacement]));
  return segmentMaskedText(text, groups)
    .map((segment) =>
      segment.maskedGroupId === null
        ? segment.text
        : (replacementById.get(segment.maskedGroupId) ?? segment.text),
    )
    .join("");
}
