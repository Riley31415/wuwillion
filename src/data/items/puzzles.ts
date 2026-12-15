import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const PUZZLES: Entry[] = [
  { thing: Thing.Mutterfly, base: Rarity.Rare, note: "all regions", aliases: ["Mutterflies"] },

  { thing: Thing.Windchimer, base: Rarity.Elusive, note: "all regions", aliases: ["Windchimers"] },
  {
    thing: Thing.VoidmatterBlocks,
    base: Rarity.Elusive,
    aliases: ["Voidmatter Block"],
  },

  {
    thing: Thing.HotSpringStargazing,
    base: Rarity.Elusive,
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
  { thing: Thing.TreasuresOfPerilousEnclave, base: Rarity.Elusive },
  { thing: Thing.SeatOfSerenity, base: Rarity.Elusive },
  { thing: Thing.FourChimeShaftpost, base: Rarity.Elusive },
  { thing: Thing.ElsewayShroud, base: Rarity.Elusive },
  { thing: Thing.MelodyOrchestration, base: Rarity.Elusive },
  { thing: Thing.TriptychChests, base: Rarity.Elusive },
  { thing: Thing.PipeMaintenance, base: Rarity.Elusive },
  { thing: Thing.DreamContagion, base: Rarity.Elusive },
  { thing: Thing.LightBuilder, base: Rarity.Elusive },
  { thing: Thing.SoliskinGuide, base: Rarity.Elusive },
  { thing: Thing.Chronosorter, base: Rarity.Elusive },
  { thing: Thing.EnergyMatrix, base: Rarity.Elusive },
  { thing: Thing.FragileRock, base: Rarity.Elusive },
  { thing: Thing.PressurePlatform, base: Rarity.Elusive },
  { thing: Thing.VineTrap, base: Rarity.Elusive },
  { thing: Thing.Viewpoint, base: Rarity.Rare },
];
