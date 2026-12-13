import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";

/** the processed ingredients Cooking makes for its dishes */
export enum Ingredient {
  Tofu = "Tofu",
  HotPotBase = "Hot Pot Base",
}

export const INGREDIENTS: Answer[] = [
  // Cooking's processed ingredients, off the 3.8 datamine (cookprocessed), names from its English text
  { name: Ingredient.Tofu, base: Rarity.Wuwillion, tags: [] },
  { name: Ingredient.HotPotBase, base: Rarity.Legendary, tags: [] },
];
