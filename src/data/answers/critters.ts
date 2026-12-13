import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { MapRegion } from "./map-regions.js";

/** the open world's critters, caught or followed, by wuthering.gg's map markers for every region */
export enum Critter {
  Blobfly = "Blobfly",
  Frostbug = "Frostbug",
  Soliskin = "Soliskin",
  Musicfly = "Musicfly",
  AzureLizard = "Azure Lizard",
  BlackStripedFrog = "Black-Striped Frog",
  BlueFeatherButterfly = "Blue Feather Butterfly",
  Chrysopa = "Chrysopa",
  GoldenRingedDragonfly = "Golden-ringed Dragonfly",
  GoldenbackFrog = "Goldenback Frog",
  GreenPitLizard = "Green Pit Lizard",
  PhoenixButterfly = "Phoenix Butterfly",
  RedFeatherButterfly = "Red Feather Butterfly",
  SilverBandedLizard = "Silver-Banded Lizard",
}

export const CRITTERS: Answer[] = [
  { name: Critter.Blobfly, base: Rarity.Uncommon, note: "all regions", tags: [], aliases: ["Blobflies"] },

  { name: Critter.Frostbug, base: Rarity.Rare, note: "all regions", tags: [], aliases: ["Frostbugs"] },
  { name: Critter.Soliskin, base: Rarity.Rare, tags: [[MapRegion.LahaiRoi]], aliases: ["Soliskins"] },

  {
    name: Critter.Musicfly,
    base: Rarity.Legendary,
    tags: [[MapRegion.Rinascita], [MapRegion.Septimont]],
    aliases: ["Musicflies"],
  },
  { name: Critter.AzureLizard, base: Rarity.Legendary, tags: [[MapRegion.Huanglong]], aliases: ["Azure Lizards"] },
  {
    name: Critter.BlackStripedFrog,
    base: Rarity.Legendary,
    tags: [[MapRegion.Huanglong]],
    aliases: ["Black-Striped Frogs"],
  },
  {
    name: Critter.BlueFeatherButterfly,
    base: Rarity.Legendary,
    tags: [[MapRegion.Huanglong]],
    aliases: ["Blue Feather Butterflies"],
  },
  { name: Critter.Chrysopa, base: Rarity.Legendary, tags: [[MapRegion.Huanglong]] },
  {
    name: Critter.GoldenRingedDragonfly,
    base: Rarity.Legendary,
    tags: [[MapRegion.Huanglong]],
    aliases: ["Golden-ringed Dragonflies"],
  },
  {
    name: Critter.GoldenbackFrog,
    base: Rarity.Legendary,
    tags: [[MapRegion.Huanglong]],
    aliases: ["Goldenback Frogs"],
  },
  {
    name: Critter.GreenPitLizard,
    base: Rarity.Legendary,
    tags: [[MapRegion.Huanglong]],
    aliases: ["Green Pit Lizards"],
  },
  {
    name: Critter.PhoenixButterfly,
    base: Rarity.Legendary,
    tags: [[MapRegion.Huanglong]],
    aliases: ["Phoenix Butterflies"],
  },
  {
    name: Critter.RedFeatherButterfly,
    base: Rarity.Legendary,
    tags: [[MapRegion.Huanglong]],
    aliases: ["Red Feather Butterflies"],
  },
  {
    name: Critter.SilverBandedLizard,
    base: Rarity.Legendary,
    tags: [[MapRegion.Huanglong]],
    aliases: ["Silver-Banded Lizards"],
  },
];
