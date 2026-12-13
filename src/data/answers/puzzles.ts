import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { MapRegion } from "./map-regions.js";

/** the open world's puzzles, by wuthering.gg's map markers for every region */
export enum Puzzle {
  Mutterfly = "Mutterfly",
  Windchimer = "Windchimer",
  VoidmatterBlocks = "Voidmatter Blocks",
  SmartprintCubeReboot = "Smartprint Cube Reboot",
}

export const PUZZLES: Answer[] = [
  { name: Puzzle.Mutterfly, base: Rarity.Rare, note: "all regions", tags: [], aliases: ["Mutterflies"] },

  { name: Puzzle.Windchimer, base: Rarity.Legendary, note: "all regions", tags: [], aliases: ["Windchimers"] },
  {
    name: Puzzle.VoidmatterBlocks,
    base: Rarity.Legendary,
    tags: [[MapRegion.LahaiRoi]],
    aliases: ["Voidmatter Block"],
  },

  // a Lahai-Roi block puzzle few players could name
  {
    name: Puzzle.SmartprintCubeReboot,
    base: Rarity.Wuwillion,
    tags: [[MapRegion.LahaiRoi]],
    aliases: ["Smartprint Cube", "Smartprint Cubes"],
  },
];
