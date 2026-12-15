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
  // the wiki's Exploration page: each region's puzzles
  { thing: Thing.TreasuresOfPerilousEnclave, base: Rarity.Legendary },
  { thing: Thing.SeatOfSerenity, base: Rarity.Legendary },
  { thing: Thing.FourChimeShaftpost, base: Rarity.Legendary },
  { thing: Thing.ElsewayShroud, base: Rarity.Legendary },
  { thing: Thing.MelodyOrchestration, base: Rarity.Legendary },
  { thing: Thing.TriptychChests, base: Rarity.Legendary },
  { thing: Thing.PipeMaintenance, base: Rarity.Legendary },
  { thing: Thing.DreamContagion, base: Rarity.Legendary },
  { thing: Thing.LightBuilder, base: Rarity.Legendary },
  { thing: Thing.SoliskinGuide, base: Rarity.Legendary },
  { thing: Thing.Chronosorter, base: Rarity.Legendary },
  { thing: Thing.EnergyMatrix, base: Rarity.Legendary },
  { thing: Thing.FragileRock, base: Rarity.Legendary },
  { thing: Thing.PressurePlatform, base: Rarity.Legendary },
  { thing: Thing.VineTrap, base: Rarity.Legendary },
  { thing: Thing.Viewpoint, base: Rarity.Rare },
];
