import { Difficulty, type Question } from "../data/model.js";
import { QUESTIONS } from "../data/questions.js";
import { seeded } from "./random.js";

/** a dive: its prompts' difficulties, in order */
const { Easy, Hard } = Difficulty;
const ORDER: Difficulty[] = [Easy, Easy, Easy, Hard, Easy, Easy, Hard];
export const ROUNDS = ORDER.length;

/** a family is asked at most once a dive; the questions with none are one more family together */
const keyOf = (q: Question): string => q.family ?? "";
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

const pick = <T>(items: readonly T[], random: () => number): T => items[Math.floor(random() * items.length)]!;

// one dive from what is left, or none if it cannot be filled: each prompt draws a family evenly from those left with
// one of its difficulty, then one of that family's questions, and the family is out for the rest of the dive
function deal(pool: Question[], random: () => number): Question[] | undefined {
  const used = new Set<string>();
  const dive: Question[] = [];
  for (const difficulty of ORDER) {
    const fits = pool.filter((q) => difficultyOf(q) === difficulty && !used.has(keyOf(q)));
    if (!fits.length) return undefined;
    const family = pick([...new Set(fits.map(keyOf))], random);
    dive.push(pick(fits.filter((q) => keyOf(q) === family), random));
    used.add(family);
  }
  return dive;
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

// Daily Dive #1's date: set it to the release day when we release, so the numbers start at #1
const FIRST_DAY = Date.UTC(2026, 11, 12);
const DAY_MS = 86400000;
/** today's daily dive number, by the UTC date: everyone plays the same dive at the same time */
export const today = (): number => Math.max(0, Math.floor((Date.now() - FIRST_DAY) / DAY_MS));
/** the `index`th daily's number, as players see it: the first is #1 */
export const dailyNumber = (index: number): string => `#${index + 1}`;
/** the UTC date of the `index`th daily, in the reader's own date format */
export const dailyDate = (index: number): string =>
  new Date(FIRST_DAY + index * DAY_MS).toLocaleDateString(undefined, { timeZone: "UTC" });
