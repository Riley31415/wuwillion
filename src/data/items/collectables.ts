import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const COLLECTABLES: Entry[] = [
  {
    thing: Thing.SonanceCasket,
    base: Rarity.Common,
    note: "all regions",
    aliases: ["Sonance Caskets", "Casket", "Caskets"],
  },
  {
    thing: Thing.SupplyChest,
    base: Rarity.Common,
    note: "all regions",
    aliases: ["Supply Chests", "Chest", "Chests"],
  },
  { thing: Thing.TidalHeritage, base: Rarity.Common, note: "all regions", aliases: ["Tidal Heritages"] },
  {
    thing: Thing.BasicSupplyChest,
    base: Rarity.Common,
    note: "all regions",
    aliases: ["Basic Supply Chests", "Basic Chest", "Astrite"],
  },
  {
    thing: Thing.PremiumSupplyChest,
    base: Rarity.Common,
    note: "all regions",
    aliases: ["Premium Supply Chests", "Premium Chest"],
  },

  {
    thing: Thing.StandardSupplyChest,
    base: Rarity.Rare,
    note: "all regions",
    aliases: ["Standard Supply Chests", "Standard Chest"],
  },
  {
    thing: Thing.AdvancedSupplyChest,
    base: Rarity.Rare,
    note: "all regions",
    aliases: ["Advanced Supply Chests", "Advanced Chest"],
  },

  {
    thing: Thing.TapeOfLastWords,
    base: Rarity.Legendary,
    members: [[Thing.Mengzhou], [Thing.LahaiRoi], [Thing.LowFuel]],
    aliases: ["Tapes of Last Words"],
  },
  // turned in at the Monument of Returning Soliseeds
  {
    thing: Thing.SoliseedOfEssehalo,
    base: Rarity.Legendary,
    members: [[Thing.LahaiRoi], [Thing.HappySoliskinFamily], [Thing.OnThinIce]],
    aliases: ["Soliseeds of Essehalo", "Soliseed"],
  },
  { thing: Thing.AutoCasket, base: Rarity.Legendary, members: [[Thing.Mengzhou]], aliases: ["Auto Caskets"] },
  {
    thing: Thing.UnclaimedRafterKite,
    base: Rarity.Legendary,
    members: [[Thing.Mengzhou]],
    aliases: ["Unclaimed Rafter Kites", "Rafter Kite"],
  },
];
