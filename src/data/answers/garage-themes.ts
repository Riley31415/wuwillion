import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";

/** the Expedition Motorbike's garage display themes */
export enum GarageTheme {
  StartorchAcademyGarageKey = "Startorch Academy Garage Key",
  LandOfXuanfangGarageKey = "Land of Xuanfang Garage Key",
}

// encore.moe's Expedition Motorbike Display Themes
export const GARAGE_THEMES: Answer[] = [
  { name: GarageTheme.StartorchAcademyGarageKey, base: Rarity.Legendary, tags: [] },
  { name: GarageTheme.LandOfXuanfangGarageKey, base: Rarity.Legendary, tags: [] },
];
