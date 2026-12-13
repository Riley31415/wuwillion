import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";

/** what hangs on the Expedition Motorbike */
export enum BikeAccessory {
  LittleSavior = "\"Little Savior\"",
  HiyukiCube = "Hiyuki Cube",
  MornyeCube = "Mornye Cube",
}

// the Expedition Motorbike's accessories
export const BIKE_ACCESSORIES: Answer[] = [
  {
    name: BikeAccessory.LittleSavior,
    base: Rarity.Legendary,
    tags: [],
    aliases: ["Little Savior"],
  },
  { name: BikeAccessory.HiyukiCube, base: Rarity.Legendary, tags: [] },
  { name: BikeAccessory.MornyeCube, base: Rarity.Legendary, tags: [] },
];
