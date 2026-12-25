import type { Question, Rated } from "../data/model.js";
import { TIERS } from "../data/tiers.js";

// case, accents, punctuation, a leading "Liberation -" or "the" and any "(...)" never decide a match; "Amp" is
// short for "Amplification" and "Deepen" theorycrafters' word for it, "NM" for "Nightmare"
export function normalize(text: string): string {
  return spaced(text).replace(/[^\p{L}\p{N}]/gu, "");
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

const words = (text: string): string[] => spaced(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const leewayOf = (text: string): number => Math.floor(text.replace(/\d/g, "").length * 0.4);

const FILLER = new Set(["the", "of", "and", "a", "an", "in", "to", "for", "on", "at", "by", "with", "from"]);

const withoutThe = (list: string[]): string[] => list.filter((w) => w !== "the");
// a text's keys: its words as typed, and in a fixed order, so that any order gives the same
const keysOf = (text: string): string[] => [normalize(text), withoutThe(words(text)).sort().join(" ")].filter(Boolean);

// the keys of a text less each of its words in turn: never less a number, nor down to filler or under 3 letters
function lessOne(text: string): string[] {
  const parts = text.replace(/\(.*?\)/g, " ").trim().split(/\s+/);
  return parts.flatMap((p, i) => {
    const left = parts.filter((_, j) => j !== i).join(" ");
    const spent = normalize(left).length < 3 || words(left).every((w) => FILLER.has(w));
    return /\d/.test(p) || spent ? [] : keysOf(left);
  });
}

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
  /** the keys of the name and of its rest, and those of each less any one word */
  keys: Set<string>;
  less: Set<string>;
  /** the words a guess may have in any order: all of them, or the rest's */
  loose: string[][];
}
function prepare(text: string): Name {
  const at = text.lastIndexOf(":");
  const [q, r] = at < 0 ? ["", text] : [text.slice(0, at), text.slice(at + 1)];
  const [qualifier, rest] = [normalize(q), normalize(r)];
  const restWords = words(r);
  const allWords = [...(q ? words(q) : []), ...restWords];
  return {
    text, whole: normalize(text), qualifier, rest, qualifierLeeway: leewayOf(qualifier), restLeeway: leewayOf(rest),
    restWords, allWords, keys: new Set([text, r].flatMap(keysOf)), less: new Set([text, r].flatMap(lessOne)),
    loose: (q ? [allWords, restWords] : [allWords]).map(withoutThe).filter((l) => l.length > 1),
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

// whether `key` is a word or run of these words ("Breaking Dawn"), or the first 4+ letters of one
function cutOf(key: string, list: string[]): boolean {
  return list.some((w, i) => {
    if (FILLER.has(w) || !/\p{L}/u.test(w)) return false;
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
/** a match with no word dropped, and whether it took correcting a typo */
interface Read extends Match {
  typo?: boolean;
}

// whether rank `a` comes before `b`: the first place they differ, lower first
function before(a: number[], b: number[]): boolean {
  const i = a.findIndex((x, j) => x !== b[j]);
  return i >= 0 && a[i]! < b[i]!;
}

// the least edits that make `typed` the words of `list` in some order, or Infinity if over `most`: each word within
// 40% of its own letters, a number exact
function shuffle(typed: string[], list: string[], most: number): number {
  if (typed.length !== list.length) return Infinity;
  let best = Infinity;
  const used = new Set<number>();
  const pair = (i: number, sum: number): void => {
    if (sum > most || sum >= best) return;
    if (i === typed.length) {
      best = sum;
      return;
    }
    list.forEach((w, j) => {
      if (used.has(j)) return;
      const room = /\d/.test(w + typed[i]) ? 0 : leewayOf(w);
      const d = distance(typed[i]!, w, room);
      if (d > room) return;
      used.add(j);
      pair(i + 1, sum + d);
      used.delete(j);
    });
  };
  pair(0, 0);
  return best;
}

// the name whose words, typos and all, a guess has in another order ("Swap Quick"), and the edits to it; none if a
// decoy is as near
function reordered(input: string, question: Question): { name: Named; edits: number } | undefined {
  const [key, typed] = [normalize(input), withoutThe(words(input))];
  if (typed.length < 2) return undefined;
  const { names, decoys } = prepared(question);
  const nearestOrder = (n: Name, most: number): number => Math.min(...n.loose.map((l) => shuffle(typed, l, most)));
  let best: Named | undefined;
  let bestRank = [Infinity, 0, 0];
  for (const n of names) {
    const rank = [nearestOrder(n, bestRank[0]!), n.alias ? 1 : 0, TIERS[n.answer.rarity].metres];
    if (rank[0] !== Infinity && before(rank, bestRank)) [best, bestRank] = [n, rank];
  }
  const edits = bestRank[0]!;
  if (!best || decoys.some((d) => nearestOrder(d, edits) <= edits || closeness(key, d.whole, edits) <= edits)) {
    return undefined;
  }
  return { name: best, edits };
}

// an exact name is taken as typed, then one in another order; then a name cut short, if only one answer and no decoy
// can be cut to it; then the closest answer within its leeway, in order or not, unless a decoy is closer still. A tie
// goes to an answer's own name over another's alias ("Crownless" over Nightmare: Crownless's), then to the lower scorer
function read(input: string, question: Question): Read | undefined {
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
  const moved = reordered(input, question);
  const other = moved && { answer: moved.name.answer, name: moved.name.text, exact: false, typo: moved.edits > 0 };
  if (moved?.edits === 0) return other;
  const cut = names.filter((n) => cutFrom(key, n));
  if (cut.length && cut.every((n) => n.answer === cut[0]!.answer) && !decoys.some((d) => cutFrom(key, d))) {
    return { answer: cut[0]!.answer, name: (cut.find((n) => !n.alias) ?? cut[0]!).text, exact: false };
  }
  // a short form of several answers may only be a typo of one of them ("Ode" of two songs is not ONE)
  if (cut.length && !cut.some((n) => n.answer === best?.answer)) return other;
  // a decoy needs no leeway of its own: being nearer than the answer found is enough to refuse the guess
  const nearer = bestRank[0]! - 1;
  if (!best || decoys.some((d) => closeness(key, d.whole, nearer) <= nearer)) return other;
  if (moved && moved.edits < bestRank[0]!) return other;
  return { answer: best.answer, name: best.text, exact: false, typo: true };
}

// whether a decoy one word from a guess counts against it: not when it has all of a fitting answer's name in it, as
// "Projection: Peach Blossom" has Peach Blossom
const against = (decoy: Name, fits: Name[]): boolean =>
  !fits.some((n) => n.allWords.every((w) => decoy.allWords.includes(w)));

// a guess one word from a name: a word too many ("Moonlit set") or one missing ("Formless" of Formless Sword), the
// rest exact but in any order. The lowest scorer of several, unless a decoy is one word away too
function wordApart(input: string, question: Question): Match | undefined {
  const [key, typed] = [normalize(input), words(input)];
  const { names, decoys } = prepared(question);
  const holds = (n: Name): boolean => typed.every((w) => n.allWords.includes(w));
  // a guess near a decoy, or whose every word is in another name, has no word too many
  const spare = !decoys.some((d) => holds(d) || reach(key, d, Infinity) < Infinity);
  const extra = lessOne(input);
  const over = (n: Name): boolean => extra.some((k) => n.keys.has(k));
  const guess = keysOf(input);
  const under = (n: Name): boolean => guess.some((k) => n.less.has(k));
  const fits = names.filter(under);
  if (decoys.some((d) => d.whole === key || over(d) || (under(d) && against(d, fits)))) return undefined;
  const holders = names.filter(holds);
  let best: Named | undefined;
  let bestRank = [Infinity, 0];
  for (const n of names) {
    const rank = [TIERS[n.answer.rarity].metres, n.alias ? 1 : 0];
    if (!before(rank, bestRank)) continue;
    if (under(n) || (spare && over(n) && holders.every((h) => h.answer === n.answer))) {
      [best, bestRank] = [n, rank];
    }
  }
  return best && { answer: best.answer, name: best.text, exact: false };
}

// the name nearest to a guess, of those that start with `left`, the guess without its last word, and are one word more
function lastWrong(key: string, left: string, question: Question): Read | undefined {
  const { names, decoys } = prepared(question);
  // a qualifier alone names nothing ("Phantom: asdf")
  if (names.some((n) => n.qualifier === left)) return undefined;
  const under = (n: Name): boolean => n.less.has(left) && [n.whole, n.rest].some((t) => t.startsWith(left));
  const fits = names.filter(under);
  if (decoys.some((d) => under(d) && against(d, fits))) return undefined;
  let best: Named | undefined;
  let bestRank = [Infinity, 0, 0];
  for (const n of fits) {
    const apart = Math.min(...[n.whole, n.rest].map((t) => distance(key, t, key.length + t.length)));
    const rank = [apart, TIERS[n.answer.rarity].metres, n.alias ? 1 : 0];
    if (before(rank, bestRank)) [best, bestRank] = [n, rank];
  }
  return best && { answer: best.answer, name: best.text, exact: false };
}

// a guess whose last word is one too many or all wrong, the rest a name cut short, or one word from several: then the
// nearest to the guess, then the lower scorer. Not for a guess near a decoy, or whose every word is in another name
function cutBeforeLast(input: string, question: Question): Match | undefined {
  const parts = input.trim().split(/\s+/);
  const last = parts.pop()!;
  const [key, typed, left] = [normalize(input), words(input), parts.join(" ")];
  const { names, decoys } = prepared(question);
  if (!left || /\d/.test(last)) return undefined;
  const holds = (n: Name): boolean => typed.every((w) => n.allWords.includes(w));
  if (decoys.some((d) => holds(d) || d.whole === normalize(left) || reach(key, d, Infinity) < Infinity)) {
    return undefined;
  }
  const hit = read(left, question) ?? lastWrong(key, normalize(left), question);
  if (!hit || hit.typo || names.some((n) => n.answer !== hit.answer && holds(n))) return undefined;
  return { answer: hit.answer, name: hit.name, exact: false };
}

/** The answer a guess names. What it has in parentheses is read as typed first ("Rover (Havoc)"), then left out as an
 *  answer's own is; a guess that is no match as it is may be one word from a name. */
export function findAnswer(input: string, question: Question): Match | undefined {
  const open = input.replace(/[()]/g, " ");
  const whole = read(open, question);
  if (open !== input && !whole?.exact) {
    const key = normalize(open);
    if (prepared(question).decoys.some((d) => d.whole === key)) return undefined;
    const bare = read(input, question);
    if (bare && (bare.exact || !whole)) return bare;
  }
  return whole ?? wordApart(open, question) ?? cutBeforeLast(open, question);
}
