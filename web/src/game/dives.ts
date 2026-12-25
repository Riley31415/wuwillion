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

// one dive out of `pool`: each prompt draws a family evenly from those left, then one of its questions, a family once a
// dive. A difficulty that runs out gets back those asked before this dive, so the pool never holds a question twice
function deal(pool: Question[], random: () => number): Question[] {
  const dive: Question[] = [];
  for (const difficulty of ORDER) {
    const fits = (from: readonly Question[]): Question[] =>
      from.filter((q) => difficultyOf(q) === difficulty && !dive.some((d) => keyOf(d) === keyOf(q)));
    if (!fits(pool).length) {
      const asked = QUESTIONS.filter((q) => difficultyOf(q) === difficulty && !pool.includes(q) && !dive.includes(q));
      pool.push(...shuffled(asked, random));
    }
    const left = fits(pool);
    if (!left.length) throw new Error("the questions cannot fill a dive");
    const family = pick([...new Set(left.map(keyOf))], random);
    const question = pick(left.filter((q) => keyOf(q) === family), random);
    dive.push(question);
    pool.splice(pool.indexOf(question), 1);
  }
  return dive;
}

/** the `index`th dive of `seed`'s run, dealt from every question not `asked` before it: easy and hard ones come back as
 *  each runs out */
export function diveAt(seed: number, index: number, asked: readonly Question[] = []): Question[] {
  const random = seeded(seed);
  const pool = shuffled(QUESTIONS.filter((q) => !asked.includes(q)), random);
  for (let n = 0; n < index; n++) deal(pool, random);
  return deal(pool, random);
}

/** the dailies' seeds, from #1: each day the first dive of its own, and past the end the last one's run. The questions'
 *  order decides what a seed asks: set a day's seed before that day */
const DAILY_SEEDS = [49157, 1982647, 4298892, 750127, 1824006, 4130831, 1558595];
export const dailySeed = (index: number): number => DAILY_SEEDS[Math.min(index, DAILY_SEEDS.length) - 1]!;
/** the prompts of daily `index`: past the seeds' own days, none asked on a day before it while there are others left */
export function dailyAt(index: number): Question[] {
  const past = index - DAILY_SEEDS.length - 1;
  return past < 0 ? diveAt(dailySeed(index), 0)
    : diveAt(dailySeed(index), past, DAILY_SEEDS.flatMap((seed) => diveAt(seed, 0)));
}
/** a new endless dive's seed: any but the dailies', whose first dives are theirs */
export function newSeed(): number {
  const seed = crypto.getRandomValues(new Uint32Array(1))[0]!;
  return DAILY_SEEDS.includes(seed) ? newSeed() : seed;
}
// when Daily Dive #1 began, the release day; each daily starts at its time of day, 00:00 UTC
const FIRST_DAY = Date.UTC(2026, 11, 25);
const DAY_MS = 86400000;
/** today's daily dive number, by UTC: everyone plays the same dive at the same time */
export const today = (): number => Math.max(0, Math.floor((Date.now() - FIRST_DAY) / DAY_MS)) + 1;
/** the `index`th daily's number, as players see it */
export const dailyNumber = (index: number): string => `#${index}`;
/** the UTC date the `index`th daily starts on, in the reader's own date format */
export const dailyDate = (index: number): string =>
  new Date(FIRST_DAY + (index - 1) * DAY_MS).toLocaleDateString(undefined, { timeZone: "UTC" });
