import type { Answer } from "../answer.js";
import { ExploreType, MapRegion, Misc, Rarity } from "../tags.js";

export const EXPLORATION: Answer[] = [
  // exploration puzzles, critters, collectables and minigames, by wuthering.gg's map markers for every region;
  // game modes, events and exploration tools (TOOLS) are other questions' answers
  {
    name: "Sonance Casket",
    tags: [[Misc.Exploration, Rarity.Common, "all regions"], [ExploreType.Collectable, Rarity.Common]],
    aliases: ["Sonance Caskets", "Casket", "Caskets"],
  },
  {
    name: "Supply Chest",
    tags: [[Misc.Exploration, Rarity.Common, "all regions"], [ExploreType.Collectable, Rarity.Common]],
    aliases: ["Supply Chests", "Chest", "Chests"],
  },

  {
    name: "Tidal Heritage",
    tags: [[Misc.Exploration, Rarity.Common, "all regions"], [ExploreType.Collectable, Rarity.Uncommon]],
    aliases: ["Tidal Heritages"],
  },
  {
    name: "Basic Supply Chest",
    tags: [[Misc.Exploration, Rarity.Common, "all regions"], [ExploreType.Collectable, Rarity.Uncommon]],
    aliases: ["Basic Supply Chests", "Basic Chest"],
  },
  {
    name: "Premium Supply Chest",
    tags: [[Misc.Exploration, Rarity.Common, "all regions"], [ExploreType.Collectable, Rarity.Uncommon]],
    aliases: ["Premium Supply Chests", "Premium Chest"],
  },
  {
    name: "Blobfly",
    tags: [[Misc.Exploration, Rarity.Uncommon, "all regions"], [ExploreType.Critter, Rarity.Uncommon]],
    aliases: ["Blobflies"],
  },
  {
    name: "Mutterfly",
    tags: [[Misc.Exploration, Rarity.Rare, "all regions"], [ExploreType.Puzzle, Rarity.Uncommon]],
    aliases: ["Mutterflies"],
  },

  {
    name: "Standard Supply Chest",
    tags: [[Misc.Exploration, Rarity.Rare, "all regions"], [ExploreType.Collectable, Rarity.Rare]],
    aliases: ["Standard Supply Chests", "Standard Chest"],
  },
  {
    name: "Advanced Supply Chest",
    tags: [[Misc.Exploration, Rarity.Rare, "all regions"], [ExploreType.Collectable, Rarity.Rare]],
    aliases: ["Advanced Supply Chests", "Advanced Chest"],
  },
  {
    name: "Treasure Spot",
    tags: [
      [Misc.Exploration, Rarity.Rare],
      [ExploreType.Minigame, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [MapRegion.Huanglong, Rarity.Rare],
      [MapRegion.LahaiRoi, Rarity.Rare],
    ],
    aliases: ["Treasure Spots"],
  },
  {
    name: "Motorbike Racing",
    tags: [[Misc.Exploration, Rarity.Rare], [ExploreType.Minigame, Rarity.Rare],
      [MapRegion.LahaiRoi, Rarity.Rare]],
    aliases: ["Motorbike Race", "Motorbike Races"],
  },
  {
    name: "Frostbug",
    tags: [[Misc.Exploration, Rarity.Rare, "all regions"], [ExploreType.Critter, Rarity.Rare]],
    aliases: ["Frostbugs"],
  },
  {
    name: "Soliskin",
    tags: [[Misc.Exploration, Rarity.Rare], [ExploreType.Critter, Rarity.Rare],
      [MapRegion.LahaiRoi, Rarity.Rare]],
    aliases: ["Soliskins"],
  },

  {
    name: "Windchimer",
    tags: [[Misc.Exploration, Rarity.Epic, "all regions"], [ExploreType.Puzzle, Rarity.Epic]],
    aliases: ["Windchimers"],
  },
  {
    name: "Musicfly",
    tags: [[Misc.Exploration, Rarity.Epic], [ExploreType.Critter, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]],
    aliases: ["Musicflies"],
  },
  {
    name: "Overflowing Palette",
    tags: [
      [Misc.Exploration, Rarity.Epic],
      [ExploreType.Minigame, Rarity.Epic],
      [MapRegion.Rinascita, Rarity.Epic],
      [MapRegion.Huanglong, Rarity.Epic],
    ],
    aliases: ["Overflowing Palettes"],
  },
  {
    name: "Void Storm Zone",
    tags: [[Misc.Exploration, Rarity.Epic], [ExploreType.Minigame, Rarity.Epic],
      [MapRegion.LahaiRoi, Rarity.Epic]],
    aliases: ["Void Storm", "Void Storm Zones"],
  },
  {
    name: "Tape of Last Words",
    tags: [
      [Misc.Exploration, Rarity.Epic],
      [ExploreType.Collectable, Rarity.Epic],
      [MapRegion.Huanglong, Rarity.Epic],
      [MapRegion.LahaiRoi, Rarity.Epic],
    ],
    aliases: ["Tapes of Last Words"],
  },
  {
    name: "Dream Patrol",
    tags: [
      [Misc.Exploration, Rarity.Epic],
      [ExploreType.Minigame, Rarity.Epic],
      [MapRegion.Rinascita, Rarity.Epic],
      [MapRegion.Huanglong, Rarity.Epic],
    ],
    aliases: ["Dream Patrols"],
  },
  {
    name: "Auto Casket",
    tags: [[Misc.Exploration, Rarity.Epic], [ExploreType.Collectable, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]],
    aliases: ["Auto Caskets"],
  },

  {
    name: "The Three Fratellis' Challenge",
    tags: [
      [Misc.Exploration, Rarity.Legendary],
      [ExploreType.Minigame, Rarity.Legendary],
      [MapRegion.Rinascita, Rarity.Legendary],
    ],
    aliases: ["Three Fratellis' Challenge", "Three Fratellis Challenge", "Three Fratellis"],
  },
  {
    name: "Mechascout: Transition",
    tags: [
      [Misc.Exploration, Rarity.Legendary],
      [ExploreType.Minigame, Rarity.Legendary],
      [MapRegion.LahaiRoi, Rarity.Legendary],
    ],
    aliases: ["Mechascout"],
  },
  {
    name: "Voidmatter Blocks",
    tags: [
      [Misc.Exploration, Rarity.Legendary],
      [ExploreType.Puzzle, Rarity.Legendary],
      [MapRegion.LahaiRoi, Rarity.Legendary],
    ],
    aliases: ["Voidmatter Block"],
  },
  {
    name: "Unclaimed Rafter Kite",
    tags: [
      [Misc.Exploration, Rarity.Legendary],
      [ExploreType.Collectable, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Unclaimed Rafter Kites", "Rafter Kite"],
  },
  {
    name: "Azure Lizard",
    tags: [
      [Misc.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Azure Lizards"],
  },
  {
    name: "Black-Striped Frog",
    tags: [
      [Misc.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Black-Striped Frogs"],
  },
  {
    name: "Blue Feather Butterfly",
    tags: [
      [Misc.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Blue Feather Butterflies"],
  },
  {
    name: "Chrysopa",
    tags: [
      [Misc.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
  },
  {
    name: "Golden-ringed Dragonfly",
    tags: [
      [Misc.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Golden-ringed Dragonflies"],
  },
  {
    name: "Goldenback Frog",
    tags: [
      [Misc.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Goldenback Frogs"],
  },
  {
    name: "Green Pit Lizard",
    tags: [
      [Misc.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Green Pit Lizards"],
  },
  {
    name: "Phoenix Butterfly",
    tags: [
      [Misc.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Phoenix Butterflies"],
  },
  {
    name: "Red Feather Butterfly",
    tags: [
      [Misc.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Red Feather Butterflies"],
  },
  {
    name: "Silver-Banded Lizard",
    tags: [
      [Misc.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Silver-Banded Lizards"],
  },

  // a Lahai-Roi block puzzle few players could name
  {
    name: "Smartprint Cube Reboot",
    tags: [
      [Misc.Exploration, Rarity.Wuwillion],
      [ExploreType.Puzzle, Rarity.Wuwillion],
      [MapRegion.LahaiRoi, Rarity.Wuwillion],
    ],
    aliases: ["Smartprint Cube", "Smartprint Cubes"],
  },
];
