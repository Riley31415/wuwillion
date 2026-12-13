import { Rarity } from "../data/tiers.js";

export type Mode = "daily" | "endless";

/** one prompt of a scored dive as it stood then: its wording, and an answer's rarity and metres, can change later */
export interface RunAnswer {
  prompt: string;
  /** null where time ran out */
  answer: string | null;
  rarity: Rarity;
  metres: number;
}

/** a dive as scored on its last answer */
export interface Run {
  mode: Mode;
  /** with `index`, the dive's prompts: an endless dive's seed is its own, the daily's is 0 */
  seed: number;
  /** the daily's day; 0 for an endless dive */
  index: number;
  /** when it was scored, in ms since 1970: kept for tracking, not shown */
  finished: number;
  answers: RunAnswer[];
  total: number;
}

const KEY = "wuwillion.history";
/** rarities saved before a change: a miss as null, the merged Epic */
const SAVED_AS: Record<string, Rarity> = { null: Rarity.Miss, epic: Rarity.Legendary };

/** every scored dive in this browser, the oldest first */
export function runs(): Run[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) ? (saved as Run[]).map((run) => ({ ...run,
      answers: run.answers.map((a) => ({ ...a, rarity: SAVED_AS[String(a.rarity)] ?? a.rarity })) })) : [];
  } catch {
    return []; // an unreadable history starts over
  }
}

export function addRun(run: Run): void {
  localStorage.setItem(KEY, JSON.stringify([...runs(), run]));
}
