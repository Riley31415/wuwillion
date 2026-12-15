import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const CRITTERS: Entry[] = [
  { thing: Thing.Blobfly, base: Rarity.Uncommon, note: "all regions", aliases: ["Blobflies"] },

  { thing: Thing.Frostbug, base: Rarity.Rare, note: "all regions", aliases: ["Frostbugs"] },
  { thing: Thing.Soliskin, base: Rarity.Uncommon, aliases: ["Soliskins"] },

  { thing: Thing.Musicfly, base: Rarity.Legendary, aliases: ["Musicflies"] },
  {
    thing: Thing.AzureLizard,
    base: Rarity.Legendary,
    aliases: ["Azure Lizards"],
  },
  {
    thing: Thing.BlackStripedFrog,
    base: Rarity.Legendary,
    aliases: ["Black-Striped Frogs"],
  },
  {
    thing: Thing.BlueFeatherButterfly,
    base: Rarity.Legendary,
    aliases: ["Blue Feather Butterflies"],
  },
  { thing: Thing.Chrysopa, base: Rarity.Legendary },
  {
    thing: Thing.GoldenRingedDragonfly,
    base: Rarity.Legendary,
    aliases: ["Golden-ringed Dragonflies"],
  },
  {
    thing: Thing.GoldenbackFrog,
    base: Rarity.Legendary,
    aliases: ["Goldenback Frogs"],
  },
  {
    thing: Thing.GreenPitLizard,
    base: Rarity.Legendary,
    aliases: ["Green Pit Lizards"],
  },
  {
    thing: Thing.PhoenixButterfly,
    base: Rarity.Legendary,
    aliases: ["Phoenix Butterflies"],
  },
  {
    thing: Thing.RedFeatherButterfly,
    base: Rarity.Legendary,
    aliases: ["Red Feather Butterflies"],
  },
  {
    thing: Thing.SilverBandedLizard,
    base: Rarity.Legendary,
    aliases: ["Silver-Banded Lizards"],
  },
];
