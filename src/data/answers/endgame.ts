import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { Enemy } from "./enemies.js";
import { MapRegion } from "./map-regions.js";
import { MatrixVersion } from "./matrix-versions.js";
import { TowerSeason } from "./tower-seasons.js";
import { Version } from "./version-numbers.js";

export const ENDGAME: Answer[] = [
  // every Overlord and Calamity class boss (encore.moe's monster list), the ones without an echo included, and
  // Endstate Matrix 3.2's Matrix Mimic; which Tower, Hologram or Wastes rotations each fought in is unsourced
  { name: Enemy.MatrixMimic, base: Rarity.Common, tags: [[MatrixVersion.V3_2], [Version.V3_2]] },

  {
    name: Enemy.MatrixSwarm,
    base: Rarity.Legendary,
    tags: [[MatrixVersion.V3_4], [MatrixVersion.V3_5], [Version.V3_4]],
  },

  {
    name: Enemy.Scar,
    base: Rarity.Common,
    tags: [
      [TowerSeason.S5, Rarity.Uncommon], [TowerSeason.S6, Rarity.Uncommon], [TowerSeason.S7, Rarity.Uncommon],
      [TowerSeason.S8, Rarity.Uncommon], [TowerSeason.S13, Rarity.Uncommon], [TowerSeason.S16, Rarity.Uncommon],
      [TowerSeason.S19, Rarity.Uncommon], [TowerSeason.S24, Rarity.Uncommon], [TowerSeason.S30, Rarity.Uncommon],
      [TowerSeason.S32, Rarity.Uncommon], [TowerSeason.S33, Rarity.Uncommon], [TowerSeason.S35, Rarity.Uncommon],
      [TowerSeason.S40, Rarity.Uncommon], [MatrixVersion.V3_3, Rarity.Uncommon], [Version.V1_0, Rarity.Uncommon],
      [MapRegion.Huanglong, Rarity.Uncommon],
    ],
    aliases: ["Scar: Lightbane Reversal", "Scar: Aberrant Nightmare"],
  },
  { name: Enemy.VesselOfTheFallenDream, base: Rarity.Legendary, tags: [[Version.V2_2]] },
  { name: Enemy.ApexChampionOfTheCitadel, base: Rarity.Legendary, tags: [[Version.V2_4]] },
  { name: Enemy.EternalHuskOfSovereign, base: Rarity.Legendary, tags: [[Version.V2_6]] },
  { name: Enemy.StarGazerOfSilentVoid, base: Rarity.Legendary, tags: [[Version.V3_0]] },
  { name: Enemy.FeralMeltdown, base: Rarity.Legendary, tags: [[Version.V3_0]] },
  { name: Enemy.Voidworm, base: Rarity.Legendary, tags: [[Version.V3_0]] },
  { name: Enemy.StellarWayfarer, base: Rarity.Legendary, tags: [[Version.V3_1]] },
  { name: Enemy.DesolateApparition, base: Rarity.Legendary, tags: [[Version.V3_1]] },
  { name: Enemy.Aleph1sCreation, base: Rarity.Legendary, tags: [[Version.V3_3]] },
];
