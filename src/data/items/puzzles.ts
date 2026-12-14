import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const PUZZLES: Entry[] = [
  { thing: Thing.Mutterfly, base: Rarity.Rare, note: "all regions", aliases: ["Mutterflies"] },

  { thing: Thing.Windchimer, base: Rarity.Legendary, note: "all regions", aliases: ["Windchimers"] },
  {
    thing: Thing.VoidmatterBlocks,
    base: Rarity.Legendary,
    aliases: ["Voidmatter Block"],
  },

  {
    thing: Thing.HotSpringStargazing,
    base: Rarity.Legendary,
    members: [[Thing.ACozyBreak], [Thing.WarmedUpAbby]],
  },

  // a Lahai-Roi block puzzle few players could name
  {
    thing: Thing.SmartprintCubeReboot,
    base: Rarity.Wuwillion,
    aliases: ["Smartprint Cube", "Smartprint Cubes"],
    members: [[Thing.Ingenuity]],
  },
];
