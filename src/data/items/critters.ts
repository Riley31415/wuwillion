import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const CRITTERS: Entry[] = [
  { thing: Thing.Blobfly, base: Rarity.Uncommon, note: "all regions", aliases: ["Blobflies"] },

  { thing: Thing.Frostbug, base: Rarity.Rare, note: "all regions", aliases: ["Frostbugs"] },
  { thing: Thing.Soliskin, base: Rarity.Uncommon, aliases: ["Soliskins"] },

  { thing: Thing.Musicfly, base: Rarity.Elusive, aliases: ["Musicflies"] },
  {
    thing: Thing.AzureLizard,
    base: Rarity.Elusive,
    aliases: ["Azure Lizards"],
  },
  {
    thing: Thing.BlackStripedFrog,
    base: Rarity.Elusive,
    aliases: ["Black-Striped Frogs"],
  },
  {
    thing: Thing.BlueFeatherButterfly,
    base: Rarity.Elusive,
    aliases: ["Blue Feather Butterflies"],
  },
  { thing: Thing.Chrysopa, base: Rarity.Elusive },
  {
    thing: Thing.GoldenRingedDragonfly,
    base: Rarity.Elusive,
    aliases: ["Golden-ringed Dragonflies"],
  },
  {
    thing: Thing.GoldenbackFrog,
    base: Rarity.Elusive,
    aliases: ["Goldenback Frogs"],
  },
  {
    thing: Thing.GreenPitLizard,
    base: Rarity.Elusive,
    aliases: ["Green Pit Lizards"],
  },
  {
    thing: Thing.PhoenixButterfly,
    base: Rarity.Elusive,
    aliases: ["Phoenix Butterflies"],
  },
  {
    thing: Thing.RedFeatherButterfly,
    base: Rarity.Elusive,
    aliases: ["Red Feather Butterflies"],
  },
  {
    thing: Thing.SilverBandedLizard,
    base: Rarity.Elusive,
    aliases: ["Silver-Banded Lizards"],
  },
];
