import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const ECHOES: Entry[] = [
  // released 1 and 3 Cost echoes (encore.moe's live list; a Phantom skin and a Nightmare each their own answer); 1 Cost
  // One in a Wuwillion is the Chop Chop part nobody names, the 3 Cost one the reindeer nobody says is Mining
  {
    thing: Thing.Gulpuff,
    base: Rarity.Common,
    members: [[Thing.PhantomGulpuff]],
    aliases: ["Phantom: Gulpuff"],
  },
  {
    thing: Thing.NightmareGulpuff,
    base: Rarity.Common,
    aliases: ["Gulpuff"],
  },
  { thing: Thing.Chirpuff, base: Rarity.Common },
  {
    thing: Thing.NightmareChirpuff,
    base: Rarity.Common,
    aliases: ["Chirpuff"],
  },
  { thing: Thing.TickTack, base: Rarity.Common },
  {
    thing: Thing.NightmareTickTack,
    base: Rarity.Common,
    aliases: ["Tick Tack"],
  },
  {
    thing: Thing.WhiffWhaff,
    base: Rarity.Common,
  },
  { thing: Thing.Hooscamp, base: Rarity.Common },
  { thing: Thing.ZigZag, base: Rarity.Common },
  { thing: Thing.SnipSnap, base: Rarity.Common },
  {
    thing: Thing.FissionJunrock,
    base: Rarity.Common,
  },
  {
    thing: Thing.VanguardJunrock,
    base: Rarity.Common,
  },
  {
    thing: Thing.BabyRoseshroom,
    base: Rarity.Common,
  },
  {
    thing: Thing.NightmareBabyRoseshroom,
    base: Rarity.Common,
    aliases: ["Baby Roseshroom"],
  },
  {
    thing: Thing.Hoartoise,
    base: Rarity.Common,
    members: [[Thing.PhantomHoartoise]],
    aliases: ["Phantom: Hoartoise"],
  },
  {
    thing: Thing.AeroPredator,
    base: Rarity.Common,
  },
  {
    thing: Thing.NightmareAeroPredator,
    base: Rarity.Common,
    aliases: ["Aero Predator"],
  },

  {
    thing: Thing.ElectroPredator,
    base: Rarity.Common,
  },
  {
    thing: Thing.NightmareElectroPredator,
    base: Rarity.Common,
    aliases: ["Electro Predator"],
  },
  {
    thing: Thing.GlacioPredator,
    base: Rarity.Common,
  },
  {
    thing: Thing.NightmareGlacioPredator,
    base: Rarity.Common,
    aliases: ["Glacio Predator"],
  },
  { thing: Thing.HavocWarrior, base: Rarity.Common },
  {
    thing: Thing.NightmareHavocWarrior,
    base: Rarity.Common,
    aliases: ["Havoc Warrior"],
  },
  { thing: Thing.FusionWarrior, base: Rarity.Common },
  { thing: Thing.Excarat, base: Rarity.Common },
  {
    thing: Thing.Cruisewing,
    base: Rarity.Common,
  },
  {
    thing: Thing.SabyrBoar,
    base: Rarity.Common,
  },
  {
    thing: Thing.DwarfCassowary,
    base: Rarity.Common,
  },
  {
    thing: Thing.NightmareDwarfCassowary,
    base: Rarity.Common,
    aliases: ["Dwarf Cassowary"],
  },
  { thing: Thing.BabyViridblazeSaurian, base: Rarity.Rare },
  {
    thing: Thing.NightmareBabyViridblazeSaurian,
    base: Rarity.Rare,
    aliases: ["Baby Viridblaze Saurian"],
  },
  { thing: Thing.Diamondclaw, base: Rarity.Common },
  {
    thing: Thing.FusionDreadmane,
    base: Rarity.Rare,
  },
  {
    thing: Thing.ClangBang,
    base: Rarity.Rare,
    members: [[Thing.PhantomClangBang]],
    aliases: ["Phantom: Clang Bang"],
  },
  {
    thing: Thing.FaeIgnis,
    base: Rarity.Rare,
    members: [[Thing.PhantomFaeIgnis]],
    aliases: ["Phantom: Fae Ignis"],
  },
  {
    thing: Thing.NimbusWraith,
    base: Rarity.Rare,
    members: [[Thing.PhantomNimbusWraith]],
    aliases: ["Phantom: Nimbus Wraith"],
  },
  {
    thing: Thing.ChestMimic,
    base: Rarity.Uncommon,
    members: [[Thing.PhantomChestMimic]],
    aliases: ["Phantom: Chest Mimic"],
  },
  {
    thing: Thing.DiggyDuggy,
    base: Rarity.Rare,
    members: [[Thing.PhantomDiggyDuggy]],
    aliases: ["Phantom: Diggy Duggy"],
  },

  { thing: Thing.HocusPocus, base: Rarity.Rare },
  { thing: Thing.LavaLarva, base: Rarity.Rare },
  {
    thing: Thing.TrafficIlluminator,
    base: Rarity.Rare,
  },
  {
    thing: Thing.GoldenJunrock,
    base: Rarity.Rare,
  },
  {
    thing: Thing.CalcifiedJunrock,
    base: Rarity.Rare,
  },
  { thing: Thing.GlacioPrism, base: Rarity.Rare },
  { thing: Thing.FusionPrism, base: Rarity.Rare },
  {
    thing: Thing.SpectroPrism,
    base: Rarity.Rare,
  },
  { thing: Thing.HavocPrism, base: Rarity.Rare },
  { thing: Thing.AeroPrism, base: Rarity.Rare },
  {
    thing: Thing.ZipZap,
    base: Rarity.Rare,
    members: [[Thing.PhantomZipZap]],
    aliases: ["Phantom: Zip Zap"],
  },
  {
    thing: Thing.IceglintDancer,
    base: Rarity.Rare,
    members: [[Thing.PhantomIceglintDancer]],
    aliases: ["Phantom: Iceglint Dancer"],
  },
  {
    thing: Thing.Smiter,
    base: Rarity.Rare,
    members: [[Thing.PhantomSmiter]],
    aliases: ["Phantom: Smiter"],
  },
  {
    thing: Thing.Smolder,
    base: Rarity.Rare,
    members: [[Thing.PhantomSmolder]],
    aliases: ["Phantom: Smolder"],
  },

  {
    thing: Thing.AeroDrake,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.ElectroDrake,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GlacioDrake,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.FusionDrake,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.SpectroDrake,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.HavocDrake,
    base: Rarity.Elusive,
  },
  { thing: Thing.LaGuardia, base: Rarity.Elusive },
  { thing: Thing.Sagittario, base: Rarity.Elusive },
  {
    thing: Thing.Sacerdos,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.DevoteesFlesh,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.ShadowStepper,
    base: Rarity.Elusive,
  },
  { thing: Thing.TremorWarrior, base: Rarity.Elusive },
  {
    thing: Thing.FloraDrone,
    base: Rarity.Elusive,
  },
  { thing: Thing.MiningDrone, base: Rarity.Elusive },
  {
    thing: Thing.GeospiderS4,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GalescourgeStalker,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.VoltscourgeStalker,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.FrostscourgeStalker,
    base: Rarity.Elusive,
  },

  {
    thing: Thing.KernelPuppetJoy,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.KernelPuppetAnger,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.KernelPuppetWorry,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.KernelPuppetReflection,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.KernelPuppetGrief,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.KernelPuppetFright,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.FogLionarchBody,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.FogLionarchHead,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.PorcelainPicket,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.StonePicket,
    base: Rarity.Elusive,
  },
  { thing: Thing.AureatePicket, base: Rarity.Elusive },
  {
    thing: Thing.JadeNetherSerpent,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.BloomburstPuppet,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.ChopChopHeadless,
    base: Rarity.Elusive,
    aliases: ["Headless"],
  },
  {
    thing: Thing.ChopChopRightless,
    base: Rarity.Elusive,
    aliases: ["Rightless"],
  },
  { thing: Thing.LottieLost, base: Rarity.Elusive },

  {
    thing: Thing.ChopChopLeftless,
    base: Rarity.Wuwillion,
    aliases: ["Leftless"],
  },

  { thing: Thing.Hoochief, base: Rarity.Common },
  {
    thing: Thing.Tambourinist,
    base: Rarity.Common,
  },
  {
    thing: Thing.NightmareTambourinist,
    base: Rarity.Common,
    aliases: ["Tambourinist"],
  },
  { thing: Thing.Flautist, base: Rarity.Common },
  {
    thing: Thing.RocksteadyGuardian,
    base: Rarity.Common,
    members: [[Thing.PhantomRocksteadyGuardian]],
    aliases: ["Phantom: Rocksteady Guardian"],
  },
  {
    thing: Thing.ChopChop,
    base: Rarity.Common,
    members: [[Thing.PhantomChopChop]],
    aliases: ["Phantom: Chop Chop"],
  },
  {
    thing: Thing.LumiscaleConstruct,
    base: Rarity.Common,
    members: [[Thing.PhantomLumiscaleConstruct]],
    aliases: ["Phantom: Lumiscale Construct"],
  },
  {
    thing: Thing.Capitaneus,
    base: Rarity.Common,
    members: [[Thing.PhantomCapitaneus]],
    aliases: ["Phantom: Capitaneus"],
  },
  { thing: Thing.GlacioDreadmane, base: Rarity.Common },
  { thing: Thing.HavocDreadmane, base: Rarity.Common },
  { thing: Thing.AutopuppetScout, base: Rarity.Common },
  { thing: Thing.VioletFeatheredHeron, base: Rarity.Common },
  {
    thing: Thing.NightmareVioletFeatheredHeron,
    base: Rarity.Common,
    aliases: ["Violet-Feathered Heron"],
  },
  { thing: Thing.CyanFeatheredHeron, base: Rarity.Common },
  {
    thing: Thing.NightmareCyanFeatheredHeron,
    base: Rarity.Common,
    aliases: ["Cyan-Feathered Heron"],
  },

  { thing: Thing.StonewallBracer, base: Rarity.Common },
  { thing: Thing.Carapace, base: Rarity.Uncommon },
  {
    thing: Thing.Lightcrusher,
    base: Rarity.Common,
    members: [[Thing.PhantomLightcrusher]],
    aliases: ["Phantom: Lightcrusher"],
  },
  { thing: Thing.ChasmGuardian, base: Rarity.Common },
  {
    thing: Thing.Spearback,
    base: Rarity.Common,
  },
  {
    thing: Thing.ViridblazeSaurian,
    base: Rarity.Common,
  },
  {
    thing: Thing.NightmareViridblazeSaurian,
    base: Rarity.Common,
    aliases: ["Viridblaze Saurian"],
  },
  {
    thing: Thing.Roseshroom,
    base: Rarity.Common,
  },
  {
    thing: Thing.NightmareRoseshroom,
    base: Rarity.Common,
    aliases: ["Roseshroom"],
  },
  {
    thing: Thing.Kerasaur,
    base: Rarity.Rare,
    members: [[Thing.PhantomKerasaur]],
    aliases: ["Phantom: Kerasaur"],
  },
  {
    thing: Thing.Corrosaurus,
    base: Rarity.Rare,
  },
  {
    thing: Thing.TwinNovaNebulousCannon,
    base: Rarity.Rare,
    members: [[Thing.PhantomTwinNovaNebulousCannon]],
    aliases: ["Phantom: Twin Nova - Nebulous Cannon", "Nebulous Cannon"],
  },
  {
    thing: Thing.TwinNovaCollapsarBlade,
    base: Rarity.Rare,
    members: [[Thing.PhantomTwinNovaCollapsarBlade]],
    aliases: ["Phantom: Twin Nova - Collapsar Blade", "Collapsar Blade"],
  },
  {
    thing: Thing.Glommoth,
    base: Rarity.Rare,
    members: [[Thing.PhantomGlommoth]],
    aliases: ["Phantom: Glommoth"],
  },
  {
    thing: Thing.SpacetrekExplorer,
    base: Rarity.Common,
  },

  {
    thing: Thing.QuestlessKnight,
    base: Rarity.Rare,
    members: [[Thing.PhantomQuestlessKnight]],
    aliases: ["Phantom: Questless Knight"],
  },
  {
    thing: Thing.VitreumDancer,
    base: Rarity.Rare,
    members: [[Thing.PhantomVitreumDancer]],
    aliases: ["Phantom: Vitreum Dancer"],
  },
  { thing: Thing.AbyssalGladius, base: Rarity.Rare },
  { thing: Thing.AbyssalMercator, base: Rarity.Rare },
  { thing: Thing.AbyssalPatricius, base: Rarity.Rare },
  { thing: Thing.DiurnusKnight, base: Rarity.Rare },
  { thing: Thing.NocturnusKnight, base: Rarity.Rare },
  { thing: Thing.VoidwingMoth, base: Rarity.Rare },
  {
    thing: Thing.CuddleWuddle,
    base: Rarity.Rare,
    members: [[Thing.PhantomCuddleWuddle]],
    aliases: ["Phantom: Cuddle Wuddle"],
  },
  { thing: Thing.Hurriclaw, base: Rarity.Rare },

  { thing: Thing.RageAgainstTheStatue, base: Rarity.Elusive },
  { thing: Thing.PilgrimsShell, base: Rarity.Elusive },
  {
    thing: Thing.SabercatProwler,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.SabercatReaver,
    base: Rarity.Elusive,
  },
  { thing: Thing.Ironhoof, base: Rarity.Elusive },
  {
    thing: Thing.ForbiddenBastion,
    base: Rarity.Elusive,
    members: [[Thing.PhantomForbiddenBastion]],
    aliases: ["Phantom: Forbidden Bastion"],
  },
  {
    thing: Thing.SkywatchLancer,
    base: Rarity.Elusive,
    members: [[Thing.PhantomSkywatchLancer]],
    aliases: ["Phantom: Skywatch Lancer"],
  },
  { thing: Thing.Kronablight, base: Rarity.Elusive },
  {
    thing: Thing.ReminiscenceKronaclaw,
    base: Rarity.Elusive,
    members: [[Thing.PhantomKronaclaw]],
    aliases: ["Phantom: Kronaclaw", "Kronaclaw"],
  },

  {
    thing: Thing.FloraReindeer,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.FrostbiteColeoid,
    base: Rarity.Elusive,
  },
  { thing: Thing.WindlashColeoid, base: Rarity.Elusive },
  {
    thing: Thing.FogLionarch,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.Formrender,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.Soulfrayer,
    base: Rarity.Elusive,
  },

  {
    thing: Thing.MiningReindeer,
    base: Rarity.Wuwillion,
  }
];
