import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { Enemy } from "./enemies.js";
import { EchoClass } from "./echo-classes.js";
import { EnemyClass } from "./enemy-classes.js";
import { EchoTrait } from "./echo-traits.js";
import { GameMode } from "./game-modes.js";
import { MapRegion } from "./map-regions.js";
import { MatrixVersion } from "./matrix-versions.js";
import { Resonator } from "./resonators.js";
import { TowerSeason } from "./tower-seasons.js";
import { Version } from "./version-numbers.js";

export const OVERLORDS: Answer[] = [
  // every Overlord and Calamity class echo (encore.moe and nanoka's echo data), a Phantom skin and a Nightmare form
  // each their own answer, a Reminiscence under its boss
  {
    name: Enemy.Crownless,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong], [TowerSeason.S15], [TowerSeason.S17],
      [TowerSeason.S21],
      [TowerSeason.S23], [TowerSeason.S28], [TowerSeason.S31], [TowerSeason.S34], [TowerSeason.S36], [TowerSeason.S41],
      [TowerSeason.S42], [GameMode.TacticalHologram], [MatrixVersion.V3_7], [MatrixVersion.V3_8], [Version.V1_0],
      [EchoClass.Transforms],
    ],
    aliases: ["Phantom: Crownless", "Phantom: Nightmare Crownless"],
  },
  {
    name: Enemy.NightmareCrownless,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong], [EchoClass.Transforms], [EchoTrait.Nightmare],
      [Version.V2_0],
    ],
    aliases: ["Crownless"],
  },
  {
    name: Enemy.TempestMephis,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong], [TowerSeason.S14], [TowerSeason.S17],
      [TowerSeason.S21],
      [TowerSeason.S29], [TowerSeason.S32], [TowerSeason.S33], [TowerSeason.S35], [TowerSeason.S38],
      [GameMode.TacticalHologram], [MatrixVersion.V3_6], [Version.V1_0], [EchoClass.Transforms],
    ],
  },
  {
    name: Enemy.NightmareTempestMephis,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong], [EchoClass.Transforms], [EchoTrait.Nightmare],
      [Version.V2_0],
    ],
    aliases: ["Tempest Mephis"],
  },
  {
    name: Enemy.ThunderingMephis,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong], [TowerSeason.S1], [TowerSeason.S2],
      [TowerSeason.S3],
      [TowerSeason.S4], [TowerSeason.S10], [TowerSeason.S11], [TowerSeason.S12], [TowerSeason.S13], [TowerSeason.S16],
      [TowerSeason.S18], [TowerSeason.S20], [TowerSeason.S23], [TowerSeason.S24], [TowerSeason.S29], [TowerSeason.S30],
      [TowerSeason.S32], [TowerSeason.S33], [TowerSeason.S34], [TowerSeason.S35], [TowerSeason.S38],
      [MatrixVersion.V3_2], [MatrixVersion.V3_3], [Version.V1_0], [EchoClass.Transforms],
    ],
    aliases: ["Phantom: Thundering Mephis"],
  },
  {
    name: Enemy.NightmareThunderingMephis,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong], [EchoClass.Transforms], [EchoTrait.Nightmare],
      [Version.V2_0],
    ],
    aliases: ["Thundering Mephis"],
  },
  {
    name: Enemy.InfernoRider,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong], [TowerSeason.S5], [TowerSeason.S6],
      [TowerSeason.S7],
      [TowerSeason.S8], [TowerSeason.S9], [TowerSeason.S10], [TowerSeason.S12], [TowerSeason.S15], [TowerSeason.S16],
      [TowerSeason.S18], [TowerSeason.S22], [TowerSeason.S29], [TowerSeason.S31], [TowerSeason.S37], [TowerSeason.S42],
      [GameMode.TacticalHologram], [MatrixVersion.V3_0], [MatrixVersion.V3_7], [Version.V1_0], [EchoClass.Transforms],
    ],
    aliases: ["Phantom: Inferno Rider", "Phantom: Nightmare Inferno Rider"],
  },
  {
    name: Enemy.NightmareInfernoRider,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong], [EchoClass.Transforms], [EchoTrait.Nightmare],
      [Version.V2_0],
    ],
    aliases: ["Inferno Rider"],
  },
  {
    name: Enemy.ImpermanenceHeron,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong], [TowerSeason.S1], [TowerSeason.S2],
      [TowerSeason.S3],
      [TowerSeason.S4], [TowerSeason.S5], [TowerSeason.S6], [TowerSeason.S9], [TowerSeason.S10], [TowerSeason.S11],
      [TowerSeason.S12], [TowerSeason.S17], [TowerSeason.S19], [TowerSeason.S28], [TowerSeason.S31], [TowerSeason.S34],
      [TowerSeason.S36], [TowerSeason.S37], [TowerSeason.S39], [TowerSeason.S40], [TowerSeason.S41], [TowerSeason.S42],
      [TowerSeason.S43], [GameMode.TacticalHologram], [MatrixVersion.V3_1], [MatrixVersion.V3_2], [MatrixVersion.V4_0],
      [Version.V1_0], [EchoClass.Transforms],
    ],
    aliases: ["Phantom: Impermanence Heron", "Heron"],
  },
  {
    name: Enemy.NightmareImpermanenceHeron,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong], [EchoClass.Transforms], [EchoTrait.Nightmare],
      [Version.V2_0],
    ],
    aliases: ["Impermanence Heron"],
  },
  {
    name: Enemy.FeilianBeringal,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong], [TowerSeason.S1], [TowerSeason.S2],
      [TowerSeason.S3],
      [TowerSeason.S4], [TowerSeason.S9], [TowerSeason.S10], [TowerSeason.S11], [TowerSeason.S13], [TowerSeason.S14],
      [TowerSeason.S15], [TowerSeason.S18], [TowerSeason.S19], [TowerSeason.S20], [TowerSeason.S22], [TowerSeason.S25],
      [TowerSeason.S27], [TowerSeason.S28], [TowerSeason.S32], [TowerSeason.S37], [TowerSeason.S38],
      [GameMode.TacticalHologram], [MatrixVersion.V3_8], [MatrixVersion.V4_0], [Version.V1_0], [EchoClass.Transforms],
    ],
    aliases: ["Phantom: Feilian Beringal", "Feilian"],
  },
  {
    name: Enemy.NightmareFeilianBeringal,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong], [EchoClass.Transforms], [EchoTrait.Nightmare],
      [Version.V2_0],
    ],
    aliases: ["Feilian Beringal"],
  },
  {
    name: Enemy.BellBorneGeochelone,
    base: Rarity.Common,
    tags: [[EchoClass.FourCost], [EnemyClass.Calamity], [MapRegion.Huanglong], [Version.V1_0]],
    aliases: ["Geochelone", "Bell-Borne"],
  },
  {
    name: Enemy.Dreamless,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Calamity], [MapRegion.Huanglong], [GameMode.TacticalHologram], [Version.V1_0],
      [EchoClass.Transforms],
    ],
    aliases: ["Phantom: Dreamless"],
  },
  {
    name: Enemy.Jue,
    base: Rarity.Common,
    tags: [[EchoClass.FourCost], [EnemyClass.Calamity], [MapRegion.Huanglong], [Version.V1_4], [EchoClass.Summons]],
    aliases: ["Jue"],
  },
  {
    name: Enemy.Hecate,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Calamity], [MapRegion.Rinascita], [TowerSeason.S27], [TowerSeason.S28],
      [GameMode.TacticalHologram],
      [Version.V2_0], [Resonator.Phrolova], [EchoClass.Summons],
    ],
  },
  // it transforms you, where plain Hecate does not
  {
    name: Enemy.NightmareHecate,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Calamity], [MapRegion.Rinascita], [EchoClass.Transforms, Rarity.Legendary],
      [EchoTrait.Nightmare],
      [Version.V2_5],
    ],
    aliases: ["Hecate"],
  },

  // the glowing firefly every Hologram climber fought, by a name no one can bring to mind
  {
    name: Enemy.LampylumenMyriad,
    base: Rarity.Rare,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong, Rarity.Uncommon],
      [TowerSeason.S26, Rarity.Uncommon],
      [TowerSeason.S27, Rarity.Uncommon], [TowerSeason.S29, Rarity.Uncommon], [TowerSeason.S30, Rarity.Uncommon],
      [TowerSeason.S31, Rarity.Uncommon], [TowerSeason.S33, Rarity.Uncommon], [TowerSeason.S34, Rarity.Uncommon],
      [TowerSeason.S36, Rarity.Uncommon], [TowerSeason.S37, Rarity.Uncommon], [TowerSeason.S38, Rarity.Uncommon],
      [TowerSeason.S39, Rarity.Uncommon], [TowerSeason.S40, Rarity.Uncommon], [TowerSeason.S41, Rarity.Uncommon],
      [TowerSeason.S43, Rarity.Uncommon], [MatrixVersion.V3_0, Rarity.Wuwillion], [Version.V1_0, Rarity.Uncommon],
      [EchoClass.Transforms],
    ],
  },
  {
    name: Enemy.NightmareLampylumenMyriad,
    base: Rarity.Rare,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong, Rarity.Uncommon], [EchoClass.Transforms],
      [EchoTrait.Nightmare],
      [Version.V2_2],
    ],
    aliases: ["Lampylumen Myriad"],
  },
  {
    name: Enemy.MourningAix,
    base: Rarity.Rare,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong, Rarity.Uncommon],
      [TowerSeason.S1, Rarity.Uncommon],
      [TowerSeason.S2, Rarity.Uncommon], [TowerSeason.S3, Rarity.Uncommon], [TowerSeason.S4, Rarity.Uncommon],
      [TowerSeason.S7, Rarity.Uncommon], [TowerSeason.S8, Rarity.Uncommon], [TowerSeason.S9, Rarity.Uncommon],
      [TowerSeason.S14, Rarity.Uncommon], [TowerSeason.S15, Rarity.Uncommon], [TowerSeason.S17, Rarity.Uncommon],
      [TowerSeason.S26, Rarity.Uncommon], [TowerSeason.S27, Rarity.Uncommon], [TowerSeason.S30, Rarity.Uncommon],
      [TowerSeason.S32, Rarity.Uncommon], [TowerSeason.S39, Rarity.Uncommon], [TowerSeason.S40, Rarity.Uncommon],
      [TowerSeason.S42, Rarity.Uncommon], [GameMode.TacticalHologram, Rarity.Uncommon], [MatrixVersion.V3_5],
      [MatrixVersion.V3_6], [Version.V1_0, Rarity.Uncommon], [EchoClass.Transforms],
    ],
    aliases: ["Phantom: Mourning Aix"],
  },
  {
    name: Enemy.NightmareMourningAix,
    base: Rarity.Rare,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong, Rarity.Uncommon], [EchoClass.Transforms],
      [EchoTrait.Nightmare],
      [Version.V2_0],
    ],
    aliases: ["Mourning Aix"],
  },
  {
    name: Enemy.FallacyOfNoReturn,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong, Rarity.Uncommon],
      [TowerSeason.S11, Rarity.Uncommon],
      [TowerSeason.S12, Rarity.Uncommon], [TowerSeason.S14, Rarity.Uncommon], [TowerSeason.S16, Rarity.Uncommon],
      [TowerSeason.S18, Rarity.Uncommon], [TowerSeason.S23, Rarity.Uncommon], [TowerSeason.S24, Rarity.Uncommon],
      [TowerSeason.S27, Rarity.Uncommon], [TowerSeason.S31, Rarity.Uncommon], [TowerSeason.S32, Rarity.Uncommon],
      [TowerSeason.S34, Rarity.Uncommon], [TowerSeason.S39, Rarity.Uncommon], [TowerSeason.S40, Rarity.Uncommon],
      [TowerSeason.S41, Rarity.Uncommon], [TowerSeason.S42, Rarity.Uncommon], [TowerSeason.S43, Rarity.Uncommon],
      [GameMode.TacticalHologram, Rarity.Rare], [Version.V1_3, Rarity.Uncommon],
    ],
    aliases: ["Phantom: Fallacy of No Return"],
  },
  {
    name: Enemy.Lorelei,
    base: Rarity.Uncommon,
    tags: [
      [EchoClass.FourCost, Rarity.Common], [EnemyClass.Overlord], [MapRegion.Rinascita],
      [GameMode.TacticalHologram, Rarity.Rare],
      [Version.V2_0], [EchoClass.Transforms, Rarity.Common],
    ],
    aliases: ["Phantom: Lorelei"],
  },
  {
    name: Enemy.SentryConstruct,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Rinascita, Rarity.Uncommon],
      [TowerSeason.S22, Rarity.Uncommon],
      [TowerSeason.S24, Rarity.Uncommon], [TowerSeason.S25, Rarity.Uncommon], [TowerSeason.S27, Rarity.Uncommon],
      [TowerSeason.S29, Rarity.Uncommon], [TowerSeason.S30, Rarity.Uncommon], [TowerSeason.S33, Rarity.Uncommon],
      [TowerSeason.S34, Rarity.Uncommon], [TowerSeason.S39, Rarity.Uncommon], [TowerSeason.S41, Rarity.Uncommon],
      [TowerSeason.S43, Rarity.Uncommon], [GameMode.TacticalHologram, Rarity.Rare], [MatrixVersion.V3_6, Rarity.Rare],
      [Version.V2_0, Rarity.Uncommon], [EchoClass.Transforms, Rarity.Rare],
    ],
    aliases: ["Phantom: Sentry Construct"],
  },
  {
    name: Enemy.DragonOfDirge,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Rinascita, Rarity.Uncommon],
      [TowerSeason.S20, Rarity.Uncommon],
      [TowerSeason.S21, Rarity.Uncommon], [TowerSeason.S22, Rarity.Uncommon], [TowerSeason.S23, Rarity.Uncommon],
      [TowerSeason.S25, Rarity.Uncommon], [TowerSeason.S26, Rarity.Uncommon], [TowerSeason.S27, Rarity.Uncommon],
      [TowerSeason.S28, Rarity.Uncommon], [TowerSeason.S29, Rarity.Uncommon], [TowerSeason.S31, Rarity.Uncommon],
      [TowerSeason.S35, Rarity.Uncommon], [TowerSeason.S37, Rarity.Uncommon], [TowerSeason.S38, Rarity.Uncommon],
      [TowerSeason.S39, Rarity.Uncommon], [TowerSeason.S41, Rarity.Uncommon], [TowerSeason.S42, Rarity.Uncommon],
      [GameMode.TacticalHologram, Rarity.Legendary], [Version.V2_0, Rarity.Uncommon],
      [EchoClass.Transforms, Rarity.Wuwillion],
    ],
  },
  {
    name: Enemy.TheFalseSovereign,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Septimont, Rarity.Uncommon],
      [TowerSeason.S33, Rarity.Uncommon],
      [TowerSeason.S34, Rarity.Uncommon], [TowerSeason.S35, Rarity.Uncommon], [GameMode.TacticalHologram, Rarity.Rare],
      [Version.V2_6, Rarity.Uncommon], [EchoClass.Transforms, Rarity.Rare],
    ],
    aliases: ["False Sovereign", "Phantom: The False Sovereign"],
  },
  {
    name: Enemy.LadyOfTheSea,
    base: Rarity.Rare,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Septimont, Rarity.Uncommon], [TowerSeason.S35],
      [TowerSeason.S36],
      [GameMode.TacticalHologram], [Version.V3_2], [EchoClass.Summons, Rarity.Uncommon],
    ],
  },
  {
    name: Enemy.LionessOfGlory,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Septimont, Rarity.Uncommon],
      [GameMode.TacticalHologram, Rarity.Rare],
      [Version.V2_4, Rarity.Uncommon], [EchoClass.Summons, Rarity.Uncommon],
    ],
  },
  {
    name: Enemy.Fleurdelys,
    base: Rarity.Uncommon,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Calamity], [MapRegion.Rinascita], [TowerSeason.S26], [TowerSeason.S28],
      [TowerSeason.S30],
      [TowerSeason.S33], [TowerSeason.S35], [TowerSeason.S36], [TowerSeason.S37], [TowerSeason.S41], [TowerSeason.S43],
      [GameMode.TacticalHologram, Rarity.Rare], [MatrixVersion.V3_4, Rarity.Rare], [MatrixVersion.V3_5, Rarity.Rare],
      [Version.V2_2], [EchoClass.Summons],
    ],
    aliases: ["Reminiscence: Fleurdelys"],
  },
  {
    name: Enemy.ThrenodianLeviathan,
    base: Rarity.Rare,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Calamity], [MapRegion.Septimont, Rarity.Uncommon],
      [Version.V2_7, Rarity.Uncommon],
      [EchoClass.Summons, Rarity.Uncommon],
    ],
    aliases: ["Leviathan", "Reminiscence: Threnodian - Leviathan"],
  },
  {
    name: Enemy.NightmareAdamSmasher,
    base: Rarity.Rare,
    note: "Cyberpunk collab",
    tags: [
      [EchoClass.FourCost, Rarity.Uncommon], [EnemyClass.Overlord], [Version.V3_4, Rarity.Uncommon],
      [EchoTrait.Nightmare, Rarity.Wuwillion],
    ],
    aliases: ["Adam Smasher", "Reminiscence - Nightmare: Adam Smasher"],
  },

  {
    name: Enemy.Fenrico,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost, Rarity.Rare], [EnemyClass.Overlord], [MapRegion.Rinascita, Rarity.Rare],
      [Version.V2_5, Rarity.Rare],
      [EchoClass.Summons, Rarity.Rare],
    ],
    aliases: ["Reminiscence: Fenrico"],
  },
  {
    name: Enemy.Hyvatia,
    base: Rarity.Rare,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.LahaiRoi], [TowerSeason.S40],
      [GameMode.TacticalHologram, Rarity.Legendary],
      [MatrixVersion.V3_1, Rarity.Legendary], [MatrixVersion.V4_0, Rarity.Legendary], [Version.V3_0],
      [EchoClass.Summons],
    ],
  },
  {
    name: Enemy.ReactorHusk,
    base: Rarity.Rare,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.LahaiRoi], [GameMode.TacticalHologram, Rarity.Legendary],
      [MatrixVersion.V3_3, Rarity.Legendary], [MatrixVersion.V3_4, Rarity.Legendary],
      [MatrixVersion.V3_5, Rarity.Legendary], [Version.V3_0], [EchoClass.Transforms],
    ],
    aliases: ["Phantom: Reactor Husk"],
  },
  {
    name: Enemy.NamelessExplorer,
    base: Rarity.Rare,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.LahaiRoi], [TowerSeason.S36], [TowerSeason.S37],
      [TowerSeason.S38],
      [GameMode.TacticalHologram, Rarity.Legendary], [MatrixVersion.V3_2, Rarity.Legendary],
      [MatrixVersion.V3_3, Rarity.Legendary], [Version.V3_1], [EchoClass.Summons],
    ],
  },
  {
    name: Enemy.Sigillum,
    base: Rarity.Legendary,
    tags: [
      [EchoClass.FourCost, Rarity.Rare], [EnemyClass.Calamity], [MapRegion.LahaiRoi, Rarity.Rare],
      [TowerSeason.S36, Rarity.Rare],
      [TowerSeason.S39, Rarity.Rare], [TowerSeason.S42, Rarity.Rare], [TowerSeason.S43, Rarity.Rare],
      [GameMode.TacticalHologram], [MatrixVersion.V3_2], [MatrixVersion.V3_4], [MatrixVersion.V3_8],
      [Version.V3_1, Rarity.Rare], [EchoClass.Summons, Rarity.Rare],
    ],
    aliases: ["Phantom: Sigillum"],
  },
  {
    name: Enemy.SuhsinTheInevitable,
    base: Rarity.Rare,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Calamity], [MapRegion.Mengzhou], [Version.V3_7],
      [MatrixVersion.V4_0, Rarity.Legendary],
    ],
    aliases: ["Suhsin", "Reminiscence: Suhsin the Inevitable"],
  },
  {
    name: Enemy.ThousandPuppetPavilion,
    base: Rarity.Rare,
    tags: [[EchoClass.FourCost], [EnemyClass.Calamity], [MapRegion.Mengzhou], [Version.V3_5], [EchoClass.Summons]],
  },

  {
    name: Enemy.MyriadSnareRustfireChassis,
    base: Rarity.Legendary,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Mengzhou], [GameMode.TacticalHologram],
      [MatrixVersion.V3_6], [Version.V3_5],
      [EchoClass.Summons],
    ],
    aliases: ["Rustfire Chassis", "Phantom: Myriad Snare: Rustfire Chassis", "Myriad Snare"],
  },
  {
    name: Enemy.CalamityEffigy,
    base: Rarity.Legendary,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Mengzhou], [GameMode.TacticalHologram],
      [MatrixVersion.V3_7], [Version.V3_5],
      [EchoClass.Transforms],
    ],
  },
  {
    name: Enemy.ThrenodianVoidborneConstruct,
    base: Rarity.Legendary,
    tags: [[EchoClass.FourCost], [EnemyClass.Calamity], [MapRegion.LahaiRoi], [Version.V3_3], [EchoClass.Summons]],
    aliases: ["Voidborne Construct", "Reminiscence: Threnodian - Voidborne Construct"],
  },

  {
    name: Enemy.NightmareKelpie,
    base: Rarity.Legendary,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Septimont], [EchoClass.Transforms, Rarity.Uncommon],
      [EchoTrait.Nightmare, Rarity.Uncommon], [Version.V2_4, Rarity.Uncommon], [GameMode.TacticalHologram],
    ],
    aliases: ["Kelpie"],
  },

  // the launch Overlord everyone fought once, whose Lingering Tunes echo no one equips
  {
    name: Enemy.MechAbomination,
    base: Rarity.Wuwillion,
    tags: [
      [EchoClass.FourCost], [EnemyClass.Overlord], [MapRegion.Huanglong], [TowerSeason.S5], [TowerSeason.S6],
      [TowerSeason.S7],
      [TowerSeason.S8], [TowerSeason.S13], [TowerSeason.S19], [TowerSeason.S20], [TowerSeason.S21], [TowerSeason.S25],
      [TowerSeason.S28], [TowerSeason.S29], [TowerSeason.S30], [TowerSeason.S31], [TowerSeason.S32], [TowerSeason.S38],
      [TowerSeason.S40], [TowerSeason.S43], [Version.V1_0], [EchoClass.Summons],
    ],
  },
  // Denia's boss: the Resonator is her own answer
  {
    name: Enemy.Denia,
    base: Rarity.Common,
    tags: [
      [EchoClass.FourCost, Rarity.Rare], [EnemyClass.Calamity], [GameMode.TacticalHologram, Rarity.Legendary],
      [MatrixVersion.V3_8, Rarity.Legendary], [Version.V3_3, Rarity.Legendary],
    ],
    aliases: ["Reminiscence: Denia"],
  },
];
