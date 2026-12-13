import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { MapRegion } from "./map-regions.js";

/** the open world's minigames, by wuthering.gg's map markers for every region */
export enum Minigame {
  TreasureSpot = "Treasure Spot",
  MotorbikeRacing = "Motorbike Racing",
  OverflowingPalette = "Overflowing Palette",
  VoidStormZone = "Void Storm Zone",
  DreamPatrol = "Dream Patrol",
  TheThreeFratellisChallenge = "The Three Fratellis' Challenge",
  MechascoutTransition = "Mechascout: Transition",
}

export const MINIGAMES: Answer[] = [
  {
    name: Minigame.TreasureSpot,
    base: Rarity.Rare,
    tags: [[MapRegion.Rinascita], [MapRegion.Septimont], [MapRegion.Mengzhou], [MapRegion.LahaiRoi]],
    aliases: ["Treasure Spots"],
  },
  {
    name: Minigame.MotorbikeRacing,
    base: Rarity.Rare,
    tags: [[MapRegion.LahaiRoi]],
    aliases: ["Motorbike Race", "Motorbike Races"],
  },

  {
    name: Minigame.OverflowingPalette,
    base: Rarity.Legendary,
    tags: [[MapRegion.Rinascita], [MapRegion.Mengzhou]],
    aliases: ["Overflowing Palettes"],
  },
  {
    name: Minigame.VoidStormZone,
    base: Rarity.Legendary,
    tags: [[MapRegion.LahaiRoi]],
    aliases: ["Void Storm", "Void Storm Zones"],
  },
  {
    name: Minigame.DreamPatrol,
    base: Rarity.Legendary,
    tags: [[MapRegion.Rinascita], [MapRegion.Mengzhou]],
    aliases: ["Dream Patrols"],
  },
  {
    name: Minigame.TheThreeFratellisChallenge,
    base: Rarity.Legendary,
    tags: [[MapRegion.Rinascita]],
    aliases: ["Three Fratellis' Challenge", "Three Fratellis Challenge", "Three Fratellis"],
  },
  {
    name: Minigame.MechascoutTransition,
    base: Rarity.Legendary,
    tags: [[MapRegion.LahaiRoi]],
    aliases: ["Mechascout"],
  },
];
