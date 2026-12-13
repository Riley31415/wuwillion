import type { Answer } from "../answer.js";

/** an enemy's class, from weakest to a world boss: its echo costs 1, 3, 4 and 4 */
export enum EnemyClass {
  Common = "Common",
  Elite = "Elite",
  Overlord = "Overlord",
  Calamity = "Calamity",
}

export const ENEMY_CLASSES: Answer[] = [
  { name: EnemyClass.Common, tags: [] },
  { name: EnemyClass.Elite, tags: [] },
  { name: EnemyClass.Overlord, tags: [] },
  { name: EnemyClass.Calamity, tags: [] },
];
