import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { MapRegion } from "./map-regions.js";
import { Version } from "./version-numbers.js";

/** the exploration tools and utilities */
export enum Utility {
  Grapple = "Grapple",
  Sensor = "Sensor",
  Levitator = "Levitator",
  Glider = "Glider",
  Lootmapper = "Lootmapper",
  CasketSonar = "Casket Sonar",
  Camera = "Camera",
  ExpeditionMotorbike = "Expedition Motorbike",
  Flight = "Flight",
  Waypoint = "Waypoint",
  StriderMechsuit = "Strider Mechsuit",
  Projector = "Projector",
  UltrasonicPulseChip = "Ultrasonic Pulse Chip",
  InscriptionDevice = "Inscription Device",
}

export const UTILITIES: Answer[] = [
  // the Utilities menu (encore.moe's Utility items, wuthering.gg), the Glider and Flight
  {
    name: Utility.Grapple,
    base: Rarity.Common,
    note: "pulls you to grapple points; from the first quest, First Resonance",
    tags: [],
    aliases: ["Grappling Hook"],
  },
  {
    name: Utility.Sensor,
    base: Rarity.Common,
    note: "scans for clues and hidden objects; from First Resonance",
    tags: [],
  },
  { name: Utility.Levitator, base: Rarity.Common, note: "lifts and moves objects; from First Resonance", tags: [] },

  {
    name: Utility.Glider,
    base: Rarity.Common,
    note: "glides down from heights; from the Prologue",
    tags: [],
    aliases: ["Glide", "Gliders", "Glider Skin", "Glider Skins"],
  },
  {
    name: Utility.Lootmapper,
    base: Rarity.Common,
    note: "finds Supply Chests and Tidal Heritage; a permit per region",
    tags: [],
  },
  {
    name: Utility.CasketSonar,
    base: Rarity.Rare,
    note: "finds Sonance Caskets; a permit per region, Sonar Circuits to recharge",
    tags: [],
  },
  { name: Utility.Camera, base: Rarity.Uncommon, note: "photo mode", tags: [] },

  {
    name: Utility.ExpeditionMotorbike,
    base: Rarity.Rare,
    note: "a vehicle",
    tags: [[Version.V3_0]],
    aliases: ["Motorbike"],
  },
  {
    name: Utility.Flight,
    base: Rarity.Rare,
    note: "flying",
    tags: [
      [Version.V2_0], [Version.V2_6], [MapRegion.Rinascita], [MapRegion.Septimont], [MapRegion.Huanglong],
      [MapRegion.TheBlackShores],
    ],
  },
  {
    name: Utility.Waypoint,
    base: Rarity.Rare,
    note: "a Resonance Beacon you place yourself; costs a core module",
    tags: [],
  },
  // 4.0's free mech for land, sea and air, as announced
  {
    name: Utility.StriderMechsuit,
    base: Rarity.Rare,
    note: "a mech for land, sea and air",
    tags: [[Version.V4_0], [MapRegion.TheNewFederation]],
    aliases: ["Mechsuit", "Mech"],
  },

  {
    name: Utility.Projector,
    base: Rarity.Legendary,
    note: "projects an Echo to solve puzzles, Lahai-Roi's above all",
    tags: [],
  },

  {
    name: Utility.UltrasonicPulseChip,
    base: Rarity.Legendary,
    note: "a quest item that clears the mud of Whining Aix's Mire",
    tags: [],
  },

  { name: Utility.InscriptionDevice, base: Rarity.Wuwillion, note: "leaves Memos for other players", tags: [] },
];
