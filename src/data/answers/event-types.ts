import type { Answer } from "../answer.js";

/** how long an event runs, and what it has you do */
export enum EventType {
  Permanent = "permanent event",
  Limited = "limited event",
  Login = "login event",
  Commission = "commission event",
  Combat = "combat event",
  Leisure = "leisure event",
  Platforming = "platforming event",
  Exploration = "exploration event",
  Newcomer = "newcomer event",
  Roguelike = "roguelike event",
  EchoDuel = "echo duel",
}

export const EVENT_TYPES: Answer[] = [
  { name: EventType.Permanent, tags: [] },
  { name: EventType.Limited, tags: [] },
  { name: EventType.Login, tags: [] },
  { name: EventType.Commission, tags: [] },
  { name: EventType.Combat, tags: [] },
  { name: EventType.Leisure, tags: [] },
  { name: EventType.Platforming, tags: [] },
  { name: EventType.Exploration, tags: [] },
  { name: EventType.Newcomer, tags: [] },
  { name: EventType.Roguelike, tags: [] },
  { name: EventType.EchoDuel, tags: [] },
];
