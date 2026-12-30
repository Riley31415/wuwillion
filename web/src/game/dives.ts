import { Difficulty, QuestionVersion, type Question } from "../data/model.js";
import { QUESTIONS } from "../data/questions.js";
import { seeded } from "./random.js";

/** a dive: its prompts' difficulties, in order */
const { Easy, Hard } = Difficulty;
const TWO_HARD: Difficulty[] = [Easy, Easy, Easy, Hard, Easy, Easy, Hard];
const THREE_HARD: Difficulty[] = [Easy, Easy, Hard, Easy, Hard, Easy, Hard];
export const ROUNDS = TWO_HARD.length;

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

/** the questions daily `index` is dealt from: those added by its day and not yet deprecated */
const poolOf = (index: number): Question[] =>
  QUESTIONS.filter((q) => q.added <= index && index < (q.deprecated ?? Infinity));
/** the orders daily `index` may take, each as likely */
const ordersOf = (index: number): Difficulty[][] =>
  (index < QuestionVersion.Day7 ? [TWO_HARD] : [TWO_HARD, THREE_HARD]);

// a dive of its seed's own, in one of the `orders`: each prompt draws a family evenly from the shuffled pool, once a
// dive, then one of its questions
function deal(all: readonly Question[], orders: Difficulty[][], random: () => number): Question[] {
  const pool = shuffled(all, random);
  const dive: Question[] = [];
  // one order alone draws nothing: a draw would change what the seeds before the second ask
  for (const difficulty of orders.length > 1 ? pick(orders, random) : orders[0]!) {
    const left = pool.filter((q) => fits(q, difficulty, dive));
    const family = pick([...new Set(left.map(keyOf))], random);
    dive.push(pick(left.filter((q) => keyOf(q) === family), random));
  }
  return dive;
}
const fits = (q: Question, difficulty: Difficulty, dive: Question[]): boolean =>
  difficultyOf(q) === difficulty && !dive.some((d) => keyOf(d) === keyOf(q));

// the dive after the `past` ones: each prompt is any question the last HELD_DAYS of them did not ask, each as likely,
// so none comes back on a beat. With none left, a day less is held back at a time
const HELD_DAYS = 6;
function dealNext(
  past: Question[][], all: readonly Question[], orders: Difficulty[][], random: () => number,
): Question[] {
  const dive: Question[] = [];
  for (const difficulty of pick(orders, random)) {
    let left: Question[] = [];
    for (let days = HELD_DAYS; !left.length && days >= 0; days--) {
      const asked = past.slice(past.length - days).flat();
      left = all.filter((q) => fits(q, difficulty, dive) && !asked.includes(q));
    }
    dive.push(pick(left, random));
  }
  return dive;
}

/** the dailies' seeds, from #1: each day a dive of its own, and past the end the last one's run, a dive a day. The pool
 *  and its order decide what a seed asks: set a day's seed before that day */
const DAILY_SEEDS = [49157, 1982647, 4298892, 750127, 1824006, 4130831, 14253607];
export const dailySeed = (index: number): number => DAILY_SEEDS[Math.min(index, DAILY_SEEDS.length) - 1]!;
const dailies: Question[][] = [];
const run = seeded(dailySeed(Infinity));
/** the prompts of daily `index`, dealt after every one before it */
export function dailyAt(index: number): Question[] {
  while (dailies.length < index) {
    const day = dailies.length + 1;
    dailies.push(day <= DAILY_SEEDS.length ? deal(poolOf(day), ordersOf(day), seeded(dailySeed(day)))
      : dealNext(dailies, poolOf(day), ordersOf(day), run));
  }
  return dailies[index - 1]!;
}
// when Daily Dive #1 began, the release day; each daily starts at its time of day, 00:00 UTC
const FIRST_DAY = Date.UTC(2026, 11, 25);
const DAY_MS = 86400000;
/** today's daily dive number, by UTC: everyone plays the same dive at the same time */
export const today = (): number => Math.max(0, Math.floor((Date.now() - FIRST_DAY) / DAY_MS)) + 1;
/** when the `index`th daily starts, in ms since 1970 */
export const dailyStart = (index: number): number => FIRST_DAY + (index - 1) * DAY_MS;
/** the `index`th daily's number, as players see it */
export const dailyNumber = (index: number): string => `#${index}`;
/** the UTC date the `index`th daily starts on, in the reader's own date format */
export const dailyDate = (index: number): string =>
  new Date(dailyStart(index)).toLocaleDateString(undefined, { timeZone: "UTC" });
