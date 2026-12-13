import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { Enemy } from "./enemies.js";
import { EchoClass } from "./echo-classes.js";
import { EnemyClass } from "./enemy-classes.js";
import { EchoTrait } from "./echo-traits.js";
import { MatrixVersion } from "./matrix-versions.js";
import { Version } from "./version-numbers.js";

export const ECHOES: Answer[] = [
  // released 1 and 3 Cost echoes (encore.moe's live list; a Phantom skin and a Nightmare each their own answer); 1 Cost
  // One in a Wuwillion is the Chop Chop part nobody names, the 3 Cost one the reindeer nobody says is Mining
  {
    name: Enemy.Gulpuff,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
    aliases: ["Phantom: Gulpuff"],
  },
  {
    name: Enemy.NightmareGulpuff,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common],
      [EchoTrait.Nightmare, Rarity.Legendary], [Version.V2_6, Rarity.Legendary], [EchoClass.Summons]],
    aliases: ["Gulpuff"],
  },
  { name: Enemy.Chirpuff, base: Rarity.Common, tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]] },
  {
    name: Enemy.NightmareChirpuff,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common],
      [EchoTrait.Nightmare, Rarity.Legendary], [Version.V2_6, Rarity.Legendary], [EchoClass.Summons]],
    aliases: ["Chirpuff"],
  },
  { name: Enemy.TickTack, base: Rarity.Common, tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]] },
  {
    name: Enemy.NightmareTickTack,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common],
      [EchoTrait.Nightmare, Rarity.Legendary], [Version.V2_8, Rarity.Legendary], [EchoClass.Summons]],
    aliases: ["Tick Tack"],
  },
  {
    name: Enemy.WhiffWhaff,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  { name: Enemy.Hooscamp, base: Rarity.Common, tags: [[EchoClass.OneCost], [EnemyClass.Common]] },
  { name: Enemy.ZigZag, base: Rarity.Common, tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]] },
  { name: Enemy.SnipSnap, base: Rarity.Common, tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]] },
  {
    name: Enemy.FissionJunrock,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.VanguardJunrock,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.BabyRoseshroom,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.NightmareBabyRoseshroom,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common],
      [EchoTrait.Nightmare, Rarity.Legendary], [Version.V2_7, Rarity.Legendary], [EchoClass.Summons]],
    aliases: ["Baby Roseshroom"],
  },
  {
    name: Enemy.Hoartoise,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common]],
    aliases: ["Phantom: Hoartoise"],
  },
  {
    name: Enemy.AeroPredator,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.NightmareAeroPredator,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common],
      [EchoTrait.Nightmare, Rarity.Legendary], [Version.V2_6, Rarity.Legendary], [EchoClass.Summons]],
    aliases: ["Aero Predator"],
  },

  {
    name: Enemy.ElectroPredator,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons, Rarity.Uncommon]],
  },
  {
    name: Enemy.NightmareElectroPredator,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common],
      [EchoTrait.Nightmare, Rarity.Legendary], [Version.V2_6, Rarity.Legendary], [EchoClass.Summons, Rarity.Uncommon]],
    aliases: ["Electro Predator"],
  },
  {
    name: Enemy.GlacioPredator,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons, Rarity.Uncommon]],
  },
  {
    name: Enemy.NightmareGlacioPredator,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common],
      [EchoTrait.Nightmare, Rarity.Legendary], [Version.V2_5, Rarity.Legendary], [EchoClass.Summons, Rarity.Uncommon]],
    aliases: ["Glacio Predator"],
  },
  { name: Enemy.HavocWarrior, base: Rarity.Common, tags: [[EchoClass.OneCost], [EnemyClass.Common]] },
  {
    name: Enemy.NightmareHavocWarrior,
    base: Rarity.Common,
    tags: [
      [EchoClass.OneCost], [EnemyClass.Common], [EchoTrait.Nightmare, Rarity.Legendary],
      [Version.V2_5, Rarity.Legendary],
    ],
    aliases: ["Havoc Warrior"],
  },
  { name: Enemy.FusionWarrior, base: Rarity.Common, tags: [[EchoClass.OneCost], [EnemyClass.Common]] },
  { name: Enemy.Excarat, base: Rarity.Common, tags: [[EchoClass.OneCost], [EnemyClass.Common]] },
  {
    name: Enemy.Cruisewing,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons, Rarity.Uncommon]],
  },
  {
    name: Enemy.SabyrBoar,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons, Rarity.Uncommon]],
  },
  {
    name: Enemy.DwarfCassowary,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons, Rarity.Uncommon]],
  },
  {
    name: Enemy.NightmareDwarfCassowary,
    base: Rarity.Common,
    tags: [[EchoClass.OneCost], [EnemyClass.Common],
      [EchoTrait.Nightmare, Rarity.Legendary], [Version.V2_8, Rarity.Legendary], [EchoClass.Summons, Rarity.Uncommon]],
    aliases: ["Dwarf Cassowary"],
  },
  { name: Enemy.BabyViridblazeSaurian, base: Rarity.Rare, tags: [[EchoClass.OneCost], [EnemyClass.Common]] },
  {
    name: Enemy.NightmareBabyViridblazeSaurian,
    base: Rarity.Rare,
    tags: [
      [EchoClass.OneCost], [EnemyClass.Common], [EchoTrait.Nightmare, Rarity.Legendary],
      [Version.V2_7, Rarity.Legendary],
    ],
    aliases: ["Baby Viridblaze Saurian"],
  },
  { name: Enemy.Diamondclaw, base: Rarity.Common, tags: [[EchoClass.OneCost], [EnemyClass.Common]] },
  {
    name: Enemy.FusionDreadmane,
    base: Rarity.Rare,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons, Rarity.Uncommon]],
  },
  {
    name: Enemy.ClangBang,
    base: Rarity.Rare,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons, Rarity.Uncommon]],
    aliases: ["Phantom: Clang Bang"],
  },
  {
    name: Enemy.FaeIgnis,
    base: Rarity.Rare,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons, Rarity.Uncommon]],
    aliases: ["Phantom: Fae Ignis"],
  },
  {
    name: Enemy.NimbusWraith,
    base: Rarity.Rare,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons, Rarity.Uncommon]],
    aliases: ["Phantom: Nimbus Wraith"],
  },
  {
    name: Enemy.ChestMimic,
    base: Rarity.Uncommon,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
    aliases: ["Phantom: Chest Mimic"],
  },
  {
    name: Enemy.DiggyDuggy,
    base: Rarity.Rare,
    tags: [[EchoClass.OneCost], [EnemyClass.Common]],
    aliases: ["Phantom: Diggy Duggy"],
  },

  { name: Enemy.HocusPocus, base: Rarity.Rare, tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]] },
  { name: Enemy.LavaLarva, base: Rarity.Rare, tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]] },
  {
    name: Enemy.TrafficIlluminator,
    base: Rarity.Rare,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.GoldenJunrock,
    base: Rarity.Rare,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.CalcifiedJunrock,
    base: Rarity.Rare,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  { name: Enemy.GlacioPrism, base: Rarity.Rare, tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]] },
  { name: Enemy.FusionPrism, base: Rarity.Rare, tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]] },
  {
    name: Enemy.SpectroPrism,
    base: Rarity.Rare,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  { name: Enemy.HavocPrism, base: Rarity.Rare, tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]] },
  { name: Enemy.AeroPrism, base: Rarity.Rare, tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]] },
  {
    name: Enemy.ZipZap,
    base: Rarity.Rare,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
    aliases: ["Phantom: Zip Zap"],
  },
  {
    name: Enemy.IceglintDancer,
    base: Rarity.Rare,
    tags: [[EchoClass.OneCost], [EnemyClass.Common]],
    aliases: ["Phantom: Iceglint Dancer"],
  },
  {
    name: Enemy.Smiter,
    base: Rarity.Rare,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
    aliases: ["Phantom: Smiter"],
  },
  {
    name: Enemy.Smolder,
    base: Rarity.Rare,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
    aliases: ["Phantom: Smolder"],
  },

  {
    name: Enemy.AeroDrake,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.ElectroDrake,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.GlacioDrake,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.FusionDrake,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.SpectroDrake,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.HavocDrake,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  { name: Enemy.LaGuardia, base: Rarity.Legendary, tags: [[EchoClass.OneCost], [EnemyClass.Common]] },
  { name: Enemy.Sagittario, base: Rarity.Legendary, tags: [[EchoClass.OneCost], [EnemyClass.Common]] },
  {
    name: Enemy.Sacerdos,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.DevoteesFlesh,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.ShadowStepper,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  { name: Enemy.TremorWarrior, base: Rarity.Legendary, tags: [[EchoClass.OneCost], [EnemyClass.Common]] },
  {
    name: Enemy.FloraDrone,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  { name: Enemy.MiningDrone, base: Rarity.Legendary, tags: [[EchoClass.OneCost], [EnemyClass.Common]] },
  {
    name: Enemy.GeospiderS4,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.GalescourgeStalker,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.VoltscourgeStalker,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.FrostscourgeStalker,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },

  {
    name: Enemy.KernelPuppetJoy,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.KernelPuppetAnger,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.KernelPuppetWorry,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.KernelPuppetReflection,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.KernelPuppetGrief,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.KernelPuppetFright,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.FogLionarchBody,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.FogLionarchHead,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.PorcelainPicket,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.StonePicket,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  { name: Enemy.AureatePicket, base: Rarity.Legendary, tags: [[EchoClass.OneCost], [EnemyClass.Common]] },
  {
    name: Enemy.JadeNetherSerpent,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.BloomburstPuppet,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
  },
  {
    name: Enemy.ChopChopHeadless,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
    aliases: ["Headless"],
  },
  {
    name: Enemy.ChopChopRightless,
    base: Rarity.Legendary,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
    aliases: ["Rightless"],
  },
  { name: Enemy.LottieLost, base: Rarity.Legendary, tags: [[EchoClass.OneCost], [EnemyClass.Common]] },

  {
    name: Enemy.ChopChopLeftless,
    base: Rarity.Wuwillion,
    tags: [[EchoClass.OneCost], [EnemyClass.Common], [EchoClass.Summons]],
    aliases: ["Leftless"],
  },

  { name: Enemy.Hoochief, base: Rarity.Common, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  {
    name: Enemy.Tambourinist,
    base: Rarity.Common,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons]],
  },
  {
    name: Enemy.NightmareTambourinist,
    base: Rarity.Common,
    tags: [
      [EchoClass.ThreeCost], [EnemyClass.Elite], [EchoTrait.Nightmare, Rarity.Rare], [Version.V2_5, Rarity.Rare],
      [EchoClass.Summons],
    ],
    aliases: ["Tambourinist"],
  },
  { name: Enemy.Flautist, base: Rarity.Common, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  {
    name: Enemy.RocksteadyGuardian,
    base: Rarity.Common,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]],
    aliases: ["Phantom: Rocksteady Guardian"],
  },
  {
    name: Enemy.ChopChop,
    base: Rarity.Common,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons]],
    aliases: ["Phantom: Chop Chop"],
  },
  {
    name: Enemy.LumiscaleConstruct,
    base: Rarity.Common,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]],
    aliases: ["Phantom: Lumiscale Construct"],
  },
  {
    name: Enemy.Capitaneus,
    base: Rarity.Common,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons]],
    aliases: ["Phantom: Capitaneus"],
  },
  { name: Enemy.GlacioDreadmane, base: Rarity.Common, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  { name: Enemy.HavocDreadmane, base: Rarity.Common, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  { name: Enemy.AutopuppetScout, base: Rarity.Common, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  { name: Enemy.VioletFeatheredHeron, base: Rarity.Common, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  {
    name: Enemy.NightmareVioletFeatheredHeron,
    base: Rarity.Common,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoTrait.Nightmare, Rarity.Rare], [Version.V2_6, Rarity.Rare]],
    aliases: ["Violet-Feathered Heron"],
  },
  { name: Enemy.CyanFeatheredHeron, base: Rarity.Common, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  {
    name: Enemy.NightmareCyanFeatheredHeron,
    base: Rarity.Common,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoTrait.Nightmare, Rarity.Rare], [Version.V2_6, Rarity.Rare]],
    aliases: ["Cyan-Feathered Heron"],
  },

  { name: Enemy.StonewallBracer, base: Rarity.Common, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  { name: Enemy.Carapace, base: Rarity.Uncommon, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  {
    name: Enemy.Lightcrusher,
    base: Rarity.Common,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]],
    aliases: ["Phantom: Lightcrusher"],
  },
  { name: Enemy.ChasmGuardian, base: Rarity.Common, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  {
    name: Enemy.Spearback,
    base: Rarity.Common,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons, Rarity.Uncommon]],
  },
  {
    name: Enemy.ViridblazeSaurian,
    base: Rarity.Common,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons, Rarity.Uncommon]],
  },
  {
    name: Enemy.NightmareViridblazeSaurian,
    base: Rarity.Common,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite],
      [EchoTrait.Nightmare, Rarity.Rare], [Version.V2_7, Rarity.Rare], [EchoClass.Summons, Rarity.Uncommon]],
    aliases: ["Viridblaze Saurian"],
  },
  {
    name: Enemy.Roseshroom,
    base: Rarity.Common,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons, Rarity.Uncommon]],
  },
  {
    name: Enemy.NightmareRoseshroom,
    base: Rarity.Common,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite],
      [EchoTrait.Nightmare, Rarity.Rare], [Version.V2_8, Rarity.Rare], [EchoClass.Summons, Rarity.Uncommon]],
    aliases: ["Roseshroom"],
  },
  {
    name: Enemy.Kerasaur,
    base: Rarity.Rare,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]],
    aliases: ["Phantom: Kerasaur"],
  },
  {
    name: Enemy.Corrosaurus,
    base: Rarity.Rare,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons, Rarity.Uncommon]],
  },
  {
    name: Enemy.TwinNovaNebulousCannon,
    base: Rarity.Rare,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]],
    aliases: ["Phantom: Twin Nova - Nebulous Cannon", "Nebulous Cannon"],
  },
  {
    name: Enemy.TwinNovaCollapsarBlade,
    base: Rarity.Rare,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]],
    aliases: ["Phantom: Twin Nova - Collapsar Blade", "Collapsar Blade"],
  },
  {
    name: Enemy.Glommoth,
    base: Rarity.Rare,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons, Rarity.Uncommon]],
    aliases: ["Phantom: Glommoth"],
  },
  {
    name: Enemy.SpacetrekExplorer,
    base: Rarity.Common,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons, Rarity.Uncommon]],
  },

  {
    name: Enemy.QuestlessKnight,
    base: Rarity.Rare,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]],
    aliases: ["Phantom: Questless Knight"],
  },
  {
    name: Enemy.VitreumDancer,
    base: Rarity.Rare,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]],
    aliases: ["Phantom: Vitreum Dancer"],
  },
  { name: Enemy.AbyssalGladius, base: Rarity.Rare, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  { name: Enemy.AbyssalMercator, base: Rarity.Rare, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  { name: Enemy.AbyssalPatricius, base: Rarity.Rare, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  { name: Enemy.DiurnusKnight, base: Rarity.Rare, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  { name: Enemy.NocturnusKnight, base: Rarity.Rare, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  { name: Enemy.VoidwingMoth, base: Rarity.Rare, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  {
    name: Enemy.CuddleWuddle,
    base: Rarity.Rare,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]],
    aliases: ["Phantom: Cuddle Wuddle"],
  },
  { name: Enemy.Hurriclaw, base: Rarity.Rare, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },

  { name: Enemy.RageAgainstTheStatue, base: Rarity.Legendary, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  { name: Enemy.PilgrimsShell, base: Rarity.Legendary, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  {
    name: Enemy.SabercatProwler,
    base: Rarity.Legendary,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons]],
  },
  {
    name: Enemy.SabercatReaver,
    base: Rarity.Legendary,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons]],
  },
  { name: Enemy.Ironhoof, base: Rarity.Legendary, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  {
    name: Enemy.ForbiddenBastion,
    base: Rarity.Legendary,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [MatrixVersion.V3_7], [EchoClass.Summons]],
    aliases: ["Phantom: Forbidden Bastion"],
  },
  {
    name: Enemy.SkywatchLancer,
    base: Rarity.Legendary,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons]],
    aliases: ["Phantom: Skywatch Lancer"],
  },
  { name: Enemy.Kronablight, base: Rarity.Legendary, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  {
    name: Enemy.ReminiscenceKronaclaw,
    base: Rarity.Legendary,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]],
    aliases: ["Phantom: Kronaclaw", "Kronaclaw"],
  },

  {
    name: Enemy.FloraReindeer,
    base: Rarity.Legendary,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons]],
  },
  {
    name: Enemy.FrostbiteColeoid,
    base: Rarity.Legendary,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons]],
  },
  { name: Enemy.WindlashColeoid, base: Rarity.Legendary, tags: [[EchoClass.ThreeCost], [EnemyClass.Elite]] },
  {
    name: Enemy.FogLionarch,
    base: Rarity.Legendary,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons]],
  },
  {
    name: Enemy.Formrender,
    base: Rarity.Legendary,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons]],
  },
  {
    name: Enemy.Soulfrayer,
    base: Rarity.Legendary,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons]],
  },

  {
    name: Enemy.MiningReindeer,
    base: Rarity.Wuwillion,
    tags: [[EchoClass.ThreeCost], [EnemyClass.Elite], [EchoClass.Summons]],
  },
];
