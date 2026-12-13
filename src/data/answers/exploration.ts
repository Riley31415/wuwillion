import type { Answer } from "../answer.js";
import { ExploreType, Kind, MapRegion, Rarity } from "../tags.js";

export const EXPLORATION: Answer[] = [
  // exploration puzzles, critters, collectables and minigames, by wuthering.gg's map markers for every region;
  // game modes, events and exploration tools (TOOLS) are other questions' answers
  {
    name: "Sonance Casket",
    tags: [[Kind.Exploration, Rarity.Common, "all regions"], [ExploreType.Collectable, Rarity.Common]],
    aliases: ["Sonance Caskets", "Casket", "Caskets"],
  },
  {
    name: "Supply Chest",
    tags: [[Kind.Exploration, Rarity.Common, "all regions"], [ExploreType.Collectable, Rarity.Common]],
    aliases: ["Supply Chests", "Chest", "Chests"],
  },

  {
    name: "Tidal Heritage",
    tags: [[Kind.Exploration, Rarity.Common, "all regions"], [ExploreType.Collectable, Rarity.Uncommon]],
    aliases: ["Tidal Heritages"],
  },
  {
    name: "Basic Supply Chest",
    tags: [[Kind.Exploration, Rarity.Common, "all regions"], [ExploreType.Collectable, Rarity.Uncommon]],
    aliases: ["Basic Supply Chests", "Basic Chest"],
  },
  {
    name: "Premium Supply Chest",
    tags: [[Kind.Exploration, Rarity.Common, "all regions"], [ExploreType.Collectable, Rarity.Uncommon]],
    aliases: ["Premium Supply Chests", "Premium Chest"],
  },
  {
    name: "Blobfly",
    tags: [[Kind.Exploration, Rarity.Uncommon, "all regions"], [ExploreType.Critter, Rarity.Uncommon]],
    aliases: ["Blobflies"],
  },
  {
    name: "Mutterfly",
    tags: [[Kind.Exploration, Rarity.Rare, "all regions"], [ExploreType.Puzzle, Rarity.Uncommon]],
    aliases: ["Mutterflies"],
  },

  {
    name: "Standard Supply Chest",
    tags: [[Kind.Exploration, Rarity.Rare, "all regions"], [ExploreType.Collectable, Rarity.Rare]],
    aliases: ["Standard Supply Chests", "Standard Chest"],
  },
  {
    name: "Advanced Supply Chest",
    tags: [[Kind.Exploration, Rarity.Rare, "all regions"], [ExploreType.Collectable, Rarity.Rare]],
    aliases: ["Advanced Supply Chests", "Advanced Chest"],
  },
  {
    name: "Treasure Spot",
    tags: [
      [Kind.Exploration, Rarity.Rare],
      [ExploreType.Minigame, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [MapRegion.Huanglong, Rarity.Rare],
      [MapRegion.RoyaFrostlands, Rarity.Rare],
    ],
    aliases: ["Treasure Spots"],
  },
  {
    name: "Motorbike Racing",
    tags: [[Kind.Exploration, Rarity.Rare], [ExploreType.Minigame, Rarity.Rare],
      [MapRegion.RoyaFrostlands, Rarity.Rare]],
    aliases: ["Motorbike Race", "Motorbike Races"],
  },
  {
    name: "Frostbug",
    tags: [[Kind.Exploration, Rarity.Rare, "all regions"], [ExploreType.Critter, Rarity.Rare]],
    aliases: ["Frostbugs"],
  },
  {
    name: "Soliskin",
    tags: [[Kind.Exploration, Rarity.Rare], [ExploreType.Critter, Rarity.Rare],
      [MapRegion.RoyaFrostlands, Rarity.Rare]],
    aliases: ["Soliskins"],
  },

  {
    name: "Windchimer",
    tags: [[Kind.Exploration, Rarity.Epic, "all regions"], [ExploreType.Puzzle, Rarity.Epic]],
    aliases: ["Windchimers"],
  },
  {
    name: "Musicfly",
    tags: [[Kind.Exploration, Rarity.Epic], [ExploreType.Critter, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]],
    aliases: ["Musicflies"],
  },
  {
    name: "Overflowing Palette",
    tags: [
      [Kind.Exploration, Rarity.Epic],
      [ExploreType.Minigame, Rarity.Epic],
      [MapRegion.Rinascita, Rarity.Epic],
      [MapRegion.Huanglong, Rarity.Epic],
    ],
    aliases: ["Overflowing Palettes"],
  },
  {
    name: "Void Storm Zone",
    tags: [[Kind.Exploration, Rarity.Epic], [ExploreType.Minigame, Rarity.Epic],
      [MapRegion.RoyaFrostlands, Rarity.Epic]],
    aliases: ["Void Storm", "Void Storm Zones"],
  },
  {
    name: "Tape of Last Words",
    tags: [
      [Kind.Exploration, Rarity.Epic],
      [ExploreType.Collectable, Rarity.Epic],
      [MapRegion.Huanglong, Rarity.Epic],
      [MapRegion.RoyaFrostlands, Rarity.Epic],
    ],
    aliases: ["Tapes of Last Words"],
  },
  {
    name: "Dream Patrol",
    tags: [
      [Kind.Exploration, Rarity.Epic],
      [ExploreType.Minigame, Rarity.Epic],
      [MapRegion.Rinascita, Rarity.Epic],
      [MapRegion.Huanglong, Rarity.Epic],
    ],
    aliases: ["Dream Patrols"],
  },
  {
    name: "Auto Casket",
    tags: [[Kind.Exploration, Rarity.Epic], [ExploreType.Collectable, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]],
    aliases: ["Auto Caskets"],
  },

  {
    name: "The Three Fratellis' Challenge",
    tags: [
      [Kind.Exploration, Rarity.Legendary],
      [ExploreType.Minigame, Rarity.Legendary],
      [MapRegion.Rinascita, Rarity.Legendary],
    ],
    aliases: ["Three Fratellis' Challenge", "Three Fratellis Challenge", "Three Fratellis"],
  },
  {
    name: "Mechascout: Transition",
    tags: [
      [Kind.Exploration, Rarity.Legendary],
      [ExploreType.Minigame, Rarity.Legendary],
      [MapRegion.RoyaFrostlands, Rarity.Legendary],
    ],
    aliases: ["Mechascout"],
  },
  {
    name: "Voidmatter Blocks",
    tags: [
      [Kind.Exploration, Rarity.Legendary],
      [ExploreType.Puzzle, Rarity.Legendary],
      [MapRegion.RoyaFrostlands, Rarity.Legendary],
    ],
    aliases: ["Voidmatter Block"],
  },
  {
    name: "Unclaimed Rafter Kite",
    tags: [
      [Kind.Exploration, Rarity.Legendary],
      [ExploreType.Collectable, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Unclaimed Rafter Kites", "Rafter Kite"],
  },
  {
    name: "Azure Lizard",
    tags: [
      [Kind.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Azure Lizards"],
  },
  {
    name: "Black-Striped Frog",
    tags: [
      [Kind.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Black-Striped Frogs"],
  },
  {
    name: "Blue Feather Butterfly",
    tags: [
      [Kind.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Blue Feather Butterflies"],
  },
  {
    name: "Chrysopa",
    tags: [
      [Kind.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
  },
  {
    name: "Golden-ringed Dragonfly",
    tags: [
      [Kind.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Golden-ringed Dragonflies"],
  },
  {
    name: "Goldenback Frog",
    tags: [
      [Kind.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Goldenback Frogs"],
  },
  {
    name: "Green Pit Lizard",
    tags: [
      [Kind.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Green Pit Lizards"],
  },
  {
    name: "Phoenix Butterfly",
    tags: [
      [Kind.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Phoenix Butterflies"],
  },
  {
    name: "Red Feather Butterfly",
    tags: [
      [Kind.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Red Feather Butterflies"],
  },
  {
    name: "Silver-Banded Lizard",
    tags: [
      [Kind.Exploration, Rarity.Legendary],
      [ExploreType.Critter, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
    aliases: ["Silver-Banded Lizards"],
  },

  // a Lahai-Roi block puzzle few players could name
  {
    name: "Smartprint Cube Reboot",
    tags: [
      [Kind.Exploration, Rarity.Wuwillion],
      [ExploreType.Puzzle, Rarity.Wuwillion],
      [MapRegion.RoyaFrostlands, Rarity.Wuwillion],
    ],
    aliases: ["Smartprint Cube", "Smartprint Cubes"],
  },
];
