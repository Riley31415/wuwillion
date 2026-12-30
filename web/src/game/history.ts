import { Rarity } from "../data/tiers.js";

/** every dive is a daily now; runs of the endless dives there once were are still kept */
export type Mode = "daily" | "endless";

/** one prompt of a scored dive as it stood then: its wording, and an answer's rarity and metres, can change later */
export interface RunAnswer {
  prompt: string;
  /** null where time ran out */
  answer: string | null;
  /** a miss's text, left typed as time ran out */
  typed?: string;
  rarity: Rarity;
  metres: number;
}

/** a dive as scored on its last answer */
export interface Run {
  mode: Mode;
  /** with `index`, the dive's prompts: the daily's seed is its day's, an endless dive's was its own */
  seed: number;
  /** the daily's number, from 1; 0 for an endless dive */
  index: number;
  /** when it was begun, in ms since 1970; missing from older runs */
  started?: number;
  /** when it was scored, in ms since 1970: kept for tracking, not shown */
  finished: number;
  answers: RunAnswer[];
  total: number;
}

const KEY = "wuwillion.history";
/** rarities saved before a change: a miss as null, the merged Epic, Legendary renamed */
const SAVED_AS: Record<string, Rarity> = { null: Rarity.Miss, epic: Rarity.Elusive, legendary: Rarity.Elusive };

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

/** dev: forget daily `index` was ever finished */
export function dropRuns(index: number): void {
  localStorage.setItem(KEY, JSON.stringify(runs().filter((run) => run.index !== index)));
}

export function addRun(run: Run): void {
  localStorage.setItem(KEY, JSON.stringify([...runs(), run]));
}
