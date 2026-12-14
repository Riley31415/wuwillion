import type { Question, Rated } from "../data/model.js";
import { TIERS } from "../data/tiers.js";

// case, accents, punctuation, a leading "Liberation -" or "the" and any "(...)" never decide a match; "Amp" is
// short for "Amplification", "NM" for "Nightmare"
export function normalize(text: string): string {
  return text.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/\(.*?\)/g, " ")
    // "Amplification", typos and all, as "amp": its long spelling widens no name's leeway for typos
    .replace(/\b(?:amp[a-z]*|[a-z]*mplif[a-z]*|[a-z]*lification)\b/g, "amp")
    .replace(/\bnm\b/g, "nightmare")
    .replace(/^\s*(resonance\s+)?liberation\s*[-:]\s*/, "")
    .replace(/^\s*the\s+/, "")
    .replace(/[^a-z0-9]/g, "");
}

function distance(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row.push(Math.min(prev[j]! + 1, row[j - 1]! + 1, prev[j - 1]! + cost));
    }
    prev = row;
  }
  return prev[b.length]!;
}

export interface Match {
  answer: Rated;
  /** the name or alias matched, as written in the answer list */
  name: string;
  /** equal once normalized: nothing to correct */
  exact: boolean;
}

// the numbers in a name, in order: never corrected, so a guess must carry exactly these
const numbers = (key: string): string => (key.match(/\d+/g) ?? []).join(" ");

// the letters may be off; numbers typed must be exactly the name's, or it is no match
function closeness(key: string, target: string): number {
  if (target === key) return 0;
  return !numbers(key) || numbers(key) === numbers(target) ? distance(key, target) : Infinity;
}

// whether rank `a` comes before `b`: the first place they differ, lower first
function before(a: number[], b: number[]): boolean {
  const i = a.findIndex((x, j) => x !== b[j]);
  return i >= 0 && a[i]! < b[i]!;
}

// an exact name is taken as typed; otherwise the closest answer within 40% of its letters, unless a decoy is closer
// still; a tie to an answer's own name over another's alias ("Crownless" over Nightmare: Crownless's), then the
// lower scorer
export function findAnswer(input: string, question: Question): Match | undefined {
  const key = normalize(input);
  if (!key) return undefined;
  let best: Match | undefined;
  let bestRank = [Infinity, 0, 0];
  for (const answer of question.answers) {
    for (const [i, name] of [answer.name, ...(answer.aliases ?? [])].entries()) {
      const target = normalize(name);
      const d = closeness(key, target);
      const rank = [d, i ? 1 : 0, TIERS[answer.rarity].metres];
      if (d > Math.floor(target.replace(/\d/g, "").length * 0.4) || !before(rank, bestRank)) continue;
      best = { answer, name, exact: d === 0 };
      bestRank = rank;
    }
  }
  if (question.decoys?.some((name) => closeness(key, normalize(name)) < bestRank[0]!)) return undefined;
  return best;
}
