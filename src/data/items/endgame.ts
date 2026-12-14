import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const ENDGAME: Entry[] = [
  // every Overlord and Calamity class boss (encore.moe's monster list), the ones without an echo included, and
  // Endstate Matrix's Matrix Mimic and Swarm (no class in game: Overlord); which Tower, Hologram or Wastes rotations
  // each fought in is unsourced
  { thing: Thing.MatrixMimic, base: Rarity.Common },
  { thing: Thing.MatrixSwarm, base: Rarity.Legendary },
  {
    thing: Thing.Scar,
    base: Rarity.Common,
    members: [[Thing.UnendingDestruction]],
    aliases: ["Scar: Lightbane Reversal", "Scar: Aberrant Nightmare"],
  },
  { thing: Thing.VesselOfTheFallenDream, base: Rarity.Legendary },
  { thing: Thing.ApexChampionOfTheCitadel, base: Rarity.Legendary },
  { thing: Thing.EternalHuskOfSovereign, base: Rarity.Legendary },
  { thing: Thing.StarGazerOfSilentVoid, base: Rarity.Legendary },
  { thing: Thing.FeralMeltdown, base: Rarity.Legendary },
  { thing: Thing.Voidworm, base: Rarity.Legendary },
  { thing: Thing.StellarWayfarer, base: Rarity.Legendary },
  { thing: Thing.DesolateApparition, base: Rarity.Legendary },
  { thing: Thing.Aleph1sCreation, base: Rarity.Legendary },
];
