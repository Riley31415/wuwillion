import type { Question, Rated } from "../data/answer.js";
import { TIERS } from "../data/tiers.js";

// case, accents, punctuation, a leading "Liberation -" or "the" and any "(...)" never decide a match; "Amp" is
// short for "Amplification", "NM" for "Nightmare"
export function normalize(text: string): string {
  return text.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/\(.*?\)/g, " ")
    .replace(/\bamp\b/g, "amplification")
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

// an exact name is taken as typed; otherwise the closest answer within 40% of its letters, a tie to the lower scorer,
// unless a decoy is closer still
export function findAnswer(input: string, question: Question): Match | undefined {
  const key = normalize(input);
  if (!key) return undefined;
  let best: Match | undefined;
  let bestDistance = Infinity;
  for (const answer of question.answers) {
    for (const name of [answer.name, ...(answer.aliases ?? [])]) {
      const target = normalize(name);
      const d = closeness(key, target);
      if (d > Math.floor(target.length * 0.4) || d > bestDistance) continue;
      if (best && d === bestDistance && TIERS[answer.rarity].metres >= TIERS[best.answer.rarity].metres) continue;
      best = { answer, name, exact: d === 0 };
      bestDistance = d;
    }
  }
  if (question.decoys?.some((name) => closeness(key, normalize(name)) < bestDistance)) return undefined;
  return best;
}
