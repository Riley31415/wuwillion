import type { Question, Rated } from "../data/model.js";
import { TIERS } from "../data/tiers.js";

// case, accents, punctuation, a leading "Liberation -" or "the" and any "(...)" never decide a match; "Amp" is
// short for "Amplification" and "Deepen" theorycrafters' word for it, "NM" for "Nightmare"
export function normalize(text: string): string {
  return spaced(text).replace(/[^a-z0-9]/g, "");
}

// normalize's work, short of joining the words
function spaced(text: string): string {
  return text.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/\(.*?\)/g, " ")
    // "Amplification", typos and all, as "amp": its long spelling widens no name's leeway for typos
    .replace(/\b(?:amp[a-z]*|[a-z]*mplif[a-z]*|[a-z]*lification|deepen[a-z]*)\b/g, "amp")
    .replace(/\bnm\b/g, "nightmare")
    .replace(/^\s*(resonance\s+)?liberation\s*[-:]\s*/, "")
    .replace(/^\s*the\s+/, "")
    .replace(/['’]/g, "");
}

const words = (text: string): string[] => spaced(text).split(/[^a-z0-9]+/).filter(Boolean);
const leewayOf = (text: string): number => Math.floor(text.replace(/\d/g, "").length * 0.4);

/** A name made ready to match once: whole, and split at its last colon into a qualifier, which only says which kind
 * is meant ("Phantom" of "Phantom: Crownless"), and the rest; each part with its typo leeway and its words. */
interface Name {
  text: string;
  whole: string;
  qualifier: string;
  rest: string;
  qualifierLeeway: number;
  restLeeway: number;
  restWords: string[];
  allWords: string[];
}
function prepare(text: string): Name {
  const at = text.lastIndexOf(":");
  const [q, r] = at < 0 ? ["", text] : [text.slice(0, at), text.slice(at + 1)];
  const [qualifier, rest] = [normalize(q), normalize(r)];
  const restWords = words(r);
  return {
    text, whole: normalize(text), qualifier, rest, qualifierLeeway: leewayOf(qualifier), restLeeway: leewayOf(rest),
    restWords, allWords: [...(q ? words(q) : []), ...restWords],
  };
}

interface Named extends Name {
  answer: Rated;
  alias: boolean;
}
// each question's names and decoys, prepared the first time it is matched against
const PREPARED = new WeakMap<Question, { names: Named[]; decoys: Name[] }>();
function prepared(question: Question): { names: Named[]; decoys: Name[] } {
  let ready = PREPARED.get(question);
  if (!ready) {
    ready = {
      names: question.answers.flatMap((answer) => [answer.name, ...(answer.aliases ?? [])]
        .map((text, i) => ({ ...prepare(text), answer, alias: i > 0 }))),
      decoys: (question.decoys ?? []).map(prepare),
    };
    PREPARED.set(question, ready);
  }
  return ready;
}

const FILLER = new Set(["the", "of", "and", "a", "an", "in", "to", "for", "on", "at", "by", "with", "from"]);

// whether `key` is a word or run of these words ("Breaking Dawn"), or the first 4+ letters of one
function cutOf(key: string, list: string[]): boolean {
  return list.some((w, i) => {
    if (FILLER.has(w) || !/[a-z]/.test(w)) return false;
    let run = "";
    for (const next of list.slice(i)) {
      if (!(run += next).startsWith(key) && !key.startsWith(run)) return false;
      if (run.length < key.length) continue;
      // a number is never cut: "Amp 1" is not "Amp 15%"
      return run === key ? key.length >= 3
        : key.length >= 4 && !/\d\d/.test(run.slice(key.length - 1, key.length + 1));
    }
    return false;
  });
}
// whether `key` is the name cut short: a guess carrying the qualifier is cut from the rest alone ("Phantom: Cr" is no
// short form), any other from every word ("Originite" for Originite: Type I)
function cutFrom(key: string, n: Name): boolean {
  return n.qualifier && key.startsWith(n.qualifier) && key.length > n.qualifier.length
    ? cutOf(key.slice(n.qualifier.length), n.restWords) : cutOf(key, n.allWords);
}

// edits from `a` to `b`, or `most` + 1 as soon as it is plain they are more than `most` apart
function distance(a: string, b: string, most: number): number {
  if (Math.abs(a.length - b.length) > most) return most + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let least = i;
    for (let j = 1; j <= b.length; j++) {
      const d = Math.min(prev[j]! + 1, row[j - 1]! + 1, prev[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
      row.push(d);
      least = Math.min(least, d);
    }
    if (least > most) return most + 1;
    prev = row;
  }
  return prev[b.length]!;
}

// the numbers in a name, in order: never corrected, so a guess must carry exactly these
const numbers = (key: string): string => (key.match(/\d+/g) ?? []).join(" ");

// the letters may be off by `most`; numbers typed must be exactly the name's, or it is no match
function closeness(key: string, target: string, most: number): number {
  if (target === key) return 0;
  return !numbers(key) || numbers(key) === numbers(target) ? distance(key, target, most) : Infinity;
}

// how far a guess is from a name, if within the name's leeway and `most`, else Infinity: 40% of the letters, the
// qualifier and the rest each within their own share, so a long qualifier widens no rest's ("Phantom: asdf" is not
// Phantom: Kerasaur)
function reach(key: string, n: Name, most: number): number {
  if (key === n.whole) return 0;
  if (!n.qualifier) {
    const d = closeness(key, n.rest, Math.min(most, n.restLeeway));
    return d <= Math.min(most, n.restLeeway) ? d : Infinity;
  }
  // the guess split where it fits best: its first part, the qualifier's length give or take its leeway, against the
  // qualifier, the rest against the rest
  let best = Infinity;
  const { qualifier: q, qualifierLeeway: lq, restLeeway: lr } = n;
  for (let i = Math.max(1, q.length - lq); i <= Math.min(key.length - 1, q.length + lq); i++) {
    const dq = closeness(key.slice(0, i), q, lq);
    if (dq > lq) continue;
    const room = Math.min(lr, most - dq, best - 1 - dq);
    if (room < 0) continue;
    const dr = closeness(key.slice(i), n.rest, room);
    if (dr <= room) best = dq + dr;
  }
  return best;
}

/** The one of `choices` that `input` is or is a typo of, by the same leeway as an answer's name; the nearest wins,
 *  the first of a tie. */
export function nearest(input: string, choices: string[]): string | undefined {
  const key = normalize(input);
  let best: string | undefined;
  let least = Infinity;
  for (const choice of choices) {
    const target = normalize(choice);
    const most = Math.min(leewayOf(target), least - 1);
    const d = closeness(key, target, most);
    if (d <= most) [best, least] = [choice, d];
  }
  return best;
}

export interface Match {
  answer: Rated;
  /** the name or alias matched, as written in the answer list */
  name: string;
  /** equal once normalized: nothing to correct */
  exact: boolean;
}

// whether rank `a` comes before `b`: the first place they differ, lower first
function before(a: number[], b: number[]): boolean {
  const i = a.findIndex((x, j) => x !== b[j]);
  return i >= 0 && a[i]! < b[i]!;
}

// an exact name is taken as typed; then a name cut short, if only one answer and no decoy can be cut to it; then the
// closest answer within its leeway, unless a decoy is closer still. A tie goes to an answer's own name over another's
// alias ("Crownless" over Nightmare: Crownless's), then to the lower scorer
export function findAnswer(input: string, question: Question): Match | undefined {
  const key = normalize(input);
  if (!key) return undefined;
  const { names, decoys } = prepared(question);
  let best: Named | undefined;
  let bestRank = [Infinity, 0, 0];
  for (const n of names) {
    const d = reach(key, n, bestRank[0]!);
    const rank = [d, n.alias ? 1 : 0, TIERS[n.answer.rarity].metres];
    if (d === Infinity || !before(rank, bestRank)) continue;
    best = n;
    bestRank = rank;
  }
  if (best && bestRank[0] === 0) return { answer: best.answer, name: best.text, exact: true };
  const cut = names.filter((n) => cutFrom(key, n));
  if (cut.length && cut.every((n) => n.answer === cut[0]!.answer) && !decoys.some((d) => cutFrom(key, d))) {
    return { answer: cut[0]!.answer, name: (cut.find((n) => !n.alias) ?? cut[0]!).text, exact: false };
  }
  // a short form of several answers may only be a typo of one of them ("Ode" of two songs is not ONE)
  if (cut.length && !cut.some((n) => n.answer === best?.answer)) return undefined;
  // a decoy needs no leeway of its own: being nearer than the answer found is enough to refuse the guess
  const nearer = bestRank[0]! - 1;
  if (!best || decoys.some((d) => closeness(key, d.whole, nearer) <= nearer)) return undefined;
  return { answer: best.answer, name: best.text, exact: false };
}
