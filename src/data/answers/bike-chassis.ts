import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { Version } from "./version-numbers.js";

/** the Expedition Motorbike's chassis mods and sets */
export enum BikeChassis {
  VoyagingStar = "Voyaging Star",
  CloudRide = "Cloud Ride",
  NightveilPiercerModelSet = "Nightveil Piercer Model Set",
  CrystalSkyChassisSet = "Crystal Sky Chassis Set",
}

// the Expedition Motorbike's chassis mods and the store's chassis sets (purchases.ts sells them too)
export const BIKE_CHASSIS: Answer[] = [
  { name: BikeChassis.VoyagingStar, base: Rarity.Legendary, tags: [] },
  { name: BikeChassis.CloudRide, base: Rarity.Legendary, tags: [] },
  {
    name: BikeChassis.NightveilPiercerModelSet,
    base: Rarity.Rare,
    tags: [[Version.V3_5]],
    aliases: ["Nightveil Piercer"],
  },
  {
    name: BikeChassis.CrystalSkyChassisSet,
    base: Rarity.Rare,
    tags: [[Version.V3_3, Rarity.Legendary]],
    aliases: ["Crystal Sky"],
  },
];
