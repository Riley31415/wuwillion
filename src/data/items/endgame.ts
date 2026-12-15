import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const ENDGAME: Entry[] = [
  // every Overlord and Calamity class boss (encore.moe's monster list), the ones without an echo included, and
  // Endstate Matrix's Matrix Mimic and Swarm (no class in game: Overlord); which Tower, Hologram or Wastes rotations
  // each fought in is unsourced
  { thing: Thing.MatrixMimic, base: Rarity.Common },
  { thing: Thing.MatrixSwarm, base: Rarity.Elusive },
  {
    thing: Thing.Scar,
    base: Rarity.Common,
    members: [[Thing.UnendingDestruction]],
    aliases: ["Scar: Lightbane Reversal", "Scar: Aberrant Nightmare"],
  },
  { thing: Thing.VesselOfTheFallenDream, base: Rarity.Elusive },
  { thing: Thing.ApexChampionOfTheCitadel, base: Rarity.Elusive },
  { thing: Thing.EternalHuskOfSovereign, base: Rarity.Elusive },
  { thing: Thing.StarGazerOfSilentVoid, base: Rarity.Elusive },
  { thing: Thing.FeralMeltdown, base: Rarity.Elusive },
  { thing: Thing.Voidworm, base: Rarity.Elusive },
  { thing: Thing.StellarWayfarer, base: Rarity.Elusive },
  { thing: Thing.DesolateApparition, base: Rarity.Elusive },
  { thing: Thing.Aleph1sCreation, base: Rarity.Elusive },
];
