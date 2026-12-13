import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { MapRegion } from "./map-regions.js";

/** the open world's collectables: chests, caskets and what else is picked up for a reward, by wuthering.gg's map
 * markers for every region */
export enum Collectable {
  SonanceCasket = "Sonance Casket",
  SupplyChest = "Supply Chest",
  TidalHeritage = "Tidal Heritage",
  BasicSupplyChest = "Basic Supply Chest",
  PremiumSupplyChest = "Premium Supply Chest",
  StandardSupplyChest = "Standard Supply Chest",
  AdvancedSupplyChest = "Advanced Supply Chest",
  TapeOfLastWords = "Tape of Last Words",
  AutoCasket = "Auto Casket",
  UnclaimedRafterKite = "Unclaimed Rafter Kite",
}

export const COLLECTABLES: Answer[] = [
  {
    name: Collectable.SonanceCasket,
    base: Rarity.Common,
    note: "all regions",
    tags: [],
    aliases: ["Sonance Caskets", "Casket", "Caskets"],
  },
  {
    name: Collectable.SupplyChest,
    base: Rarity.Common,
    note: "all regions",
    tags: [],
    aliases: ["Supply Chests", "Chest", "Chests"],
  },
  { name: Collectable.TidalHeritage, base: Rarity.Common, note: "all regions", tags: [], aliases: ["Tidal Heritages"] },
  {
    name: Collectable.BasicSupplyChest,
    base: Rarity.Common,
    note: "all regions",
    tags: [],
    aliases: ["Basic Supply Chests", "Basic Chest"],
  },
  {
    name: Collectable.PremiumSupplyChest,
    base: Rarity.Common,
    note: "all regions",
    tags: [],
    aliases: ["Premium Supply Chests", "Premium Chest"],
  },

  {
    name: Collectable.StandardSupplyChest,
    base: Rarity.Rare,
    note: "all regions",
    tags: [],
    aliases: ["Standard Supply Chests", "Standard Chest"],
  },
  {
    name: Collectable.AdvancedSupplyChest,
    base: Rarity.Rare,
    note: "all regions",
    tags: [],
    aliases: ["Advanced Supply Chests", "Advanced Chest"],
  },

  {
    name: Collectable.TapeOfLastWords,
    base: Rarity.Legendary,
    tags: [[MapRegion.Mengzhou], [MapRegion.LahaiRoi]],
    aliases: ["Tapes of Last Words"],
  },
  { name: Collectable.AutoCasket, base: Rarity.Legendary, tags: [[MapRegion.Mengzhou]], aliases: ["Auto Caskets"] },
  {
    name: Collectable.UnclaimedRafterKite,
    base: Rarity.Legendary,
    tags: [[MapRegion.Mengzhou]],
    aliases: ["Unclaimed Rafter Kites", "Rafter Kite"],
  },
];
