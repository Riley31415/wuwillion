import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { Cost } from "./costs.js";
import { EventType } from "./event-types.js";
import { MapRegion } from "./map-regions.js";
import { Version } from "./version-numbers.js";

/** the game modes */
export enum GameMode {
  TacticalHologram = "Tactical Hologram",
  TowerOfAdversity = "Tower of Adversity",
  WhimperingWastes = "Whimpering Wastes",
  IllusiveRealm = "Illusive Realm",
  DepthsOfIllusiveRealm = "Depths of Illusive Realm",
  BossChallenge = "Boss Challenge",
  TacetField = "Tacet Field",
  ForgeryChallenge = "Forgery Challenge",
  PeaksOfPrestige = "Peaks of Prestige",
  TacticalHologramCalamity = "Tactical Hologram: Calamity",
  TacticalHologramPhantomPain = "Tactical Hologram: Phantom Pain",
  WeeklyChallenge = "Weekly Challenge",
  NightmareNest = "Nightmare Nest",
  Fishing = "Fishing",
  TacetDiscordNest = "Tacet Discord Nest",
  SimulationTraining = "Simulation Training",
}

export const GAME_MODES: Answer[] = [
  {
    name: GameMode.TacticalHologram,
    base: Rarity.Uncommon,
    note: "boss challenge",
    tags: [[EventType.Permanent, Rarity.Common]],
  },
  {
    name: GameMode.TowerOfAdversity,
    base: Rarity.Common,
    tags: [[MapRegion.Huanglong, Rarity.Rare]],
    aliases: ["TOA"],
  },

  // the permanent modes (prydwen, bluestacks, game8 guides; mode shops in encore.moe's items); events left out
  { name: GameMode.WhimperingWastes, base: Rarity.Common, tags: [] },
  {
    name: GameMode.IllusiveRealm,
    base: Rarity.Common,
    tags: [[Cost.Waveplates, Rarity.Rare, "Thousand Gateways' Remnant Crystal"]],
  },

  { name: GameMode.DepthsOfIllusiveRealm, base: Rarity.Rare, tags: [] },

  {
    name: GameMode.BossChallenge,
    base: Rarity.Rare,
    tags: [[Cost.Waveplates, Rarity.Common, "60 Waveplates: Overlord and Calamity bosses' ascension materials"]],
    aliases: ["Bosses", "World Boss", "Field Boss", "Overlord Boss", "Boss Fights"],
  },
  {
    name: GameMode.TacetField,
    base: Rarity.Rare,
    tags: [[Cost.Waveplates, Rarity.Common, "60 Waveplates: Echoes, Tuners, Sealed Tubes"]],
    aliases: ["Tacet Field Cleanup", "Tacet Fields", "Tacet Suppression"],
  },
  {
    name: GameMode.ForgeryChallenge,
    base: Rarity.Rare,
    tags: [[Cost.Waveplates, Rarity.Common, "40 Waveplates: weapon and skill materials"]],
    aliases: ["Forgery", "Forgeries", "Forgery Challenges", "Forgery Domain"],
  },
  { name: GameMode.PeaksOfPrestige, base: Rarity.Rare, note: "card duels", tags: [] },
  { name: GameMode.TacticalHologramCalamity, base: Rarity.Rare, tags: [] },

  { name: GameMode.TacticalHologramPhantomPain, base: Rarity.Legendary, tags: [] },
  {
    name: GameMode.WeeklyChallenge,
    base: Rarity.Legendary,
    tags: [[Cost.Waveplates, Rarity.Uncommon, "60 Waveplates, 3 claims a week"]],
    aliases: ["Weekly Boss", "Weekly Bosses", "Weeklies"],
  },
  { name: GameMode.NightmareNest, base: Rarity.Legendary, tags: [], aliases: ["Nightmare Field"] },
  { name: GameMode.Fishing, base: Rarity.Uncommon, tags: [[MapRegion.Rinascita]] },

  { name: GameMode.TacetDiscordNest, base: Rarity.Legendary, tags: [[Version.V3_x]] },

  {
    name: GameMode.SimulationTraining,
    base: Rarity.Wuwillion,
    tags: [[Cost.Waveplates, Rarity.Uncommon, "40 Waveplates: EXP and Shell Credits"]],
    aliases: ["Simulation Challenge", "Sim Training", "Simulation Training Ground"],
  },
];
