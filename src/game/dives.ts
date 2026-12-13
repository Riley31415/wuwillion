import { Difficulty, type Question } from "../data/answer.js";
import { QUESTIONS } from "../data/questions.js";
import { seeded } from "./random.js";

/** a dive: this many easy prompts, then this many hard ones */
const SHAPE: [Difficulty, number][] = [[Difficulty.Easy, 4], [Difficulty.Hard, 1]];
export const ROUNDS = SHAPE.reduce((sum, [, count]) => sum + count, 0);

/** a family is asked at most once a dive; a question with none is its own */
const keyOf = (q: Question): string => q.family ?? q.prompt;
export const difficultyOf = (q: Question): Difficulty => q.difficulty ?? Difficulty.Easy;

// a Fisher-Yates shuffle into a new array
export function shuffled<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

// one dive from what is left, or none if it cannot be filled: the scarcest difficulty picks first, and each the
// fullest families first, so the fewest are stranded
function deal(pool: Question[], random: () => number): Question[] | undefined {
  const left = new Map<string, number>();
  for (const q of pool) left.set(keyOf(q), (left.get(keyOf(q)) ?? 0) + 1);
  const of = (difficulty: Difficulty): Question[] => pool.filter((q) => difficultyOf(q) === difficulty);
  const used = new Set<string>();
  const parts = new Map<Difficulty, Question[]>();
  for (const [difficulty, count] of [...SHAPE].sort(([a, m], [b, n]) => of(a).length / m - of(b).length / n)) {
    const these = of(difficulty)
      .sort((a, b) => left.get(keyOf(b))! - left.get(keyOf(a))!)
      .filter((q) => !used.has(keyOf(q)) && used.add(keyOf(q)))
      .slice(0, count);
    if (these.length < count) return undefined;
    parts.set(difficulty, these);
  }
  return SHAPE.flatMap(([difficulty]) => shuffled(parts.get(difficulty)!, random));
}

/**
 * the `index`th dive of `seed`'s run: every question is asked once before any is asked again, though the last few
 * of one pass can meet the next pass's early ones
 */
export function diveAt(seed: number, index: number): Question[] {
  const random = seeded(seed);
  const pool: Question[] = [];
  for (let n = 0; ; n++) {
    let dive = deal(pool, random);
    if (!dive) {
      pool.push(...shuffled(QUESTIONS, random));
      dive = deal(pool, random);
      if (!dive) throw new Error("the questions cannot fill a dive");
    }
    if (n === index) return dive;
    for (const q of dive) pool.splice(pool.indexOf(q), 1);
  }
}

const FIRST_DAY = Date.UTC(2026, 11, 12);
const DAY_MS = 86400000;
/** today's daily dive number, by the UTC date: everyone plays the same dive at the same time */
export const today = (): number => Math.max(0, Math.floor((Date.now() - FIRST_DAY) / DAY_MS));
/** the UTC date of the `index`th daily, in the reader's own date format */
export const dailyDate = (index: number): string =>
  new Date(FIRST_DAY + index * DAY_MS).toLocaleDateString(undefined, { timeZone: "UTC" });
