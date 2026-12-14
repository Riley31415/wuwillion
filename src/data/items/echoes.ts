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
    base: Rarity.Legendary,
  },
  {
    thing: Thing.ElectroDrake,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GlacioDrake,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.FusionDrake,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.SpectroDrake,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.HavocDrake,
    base: Rarity.Legendary,
  },
  { thing: Thing.LaGuardia, base: Rarity.Legendary },
  { thing: Thing.Sagittario, base: Rarity.Legendary },
  {
    thing: Thing.Sacerdos,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.DevoteesFlesh,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.ShadowStepper,
    base: Rarity.Legendary,
  },
  { thing: Thing.TremorWarrior, base: Rarity.Legendary },
  {
    thing: Thing.FloraDrone,
    base: Rarity.Legendary,
  },
  { thing: Thing.MiningDrone, base: Rarity.Legendary },
  {
    thing: Thing.GeospiderS4,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GalescourgeStalker,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.VoltscourgeStalker,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.FrostscourgeStalker,
    base: Rarity.Legendary,
  },

  {
    thing: Thing.KernelPuppetJoy,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.KernelPuppetAnger,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.KernelPuppetWorry,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.KernelPuppetReflection,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.KernelPuppetGrief,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.KernelPuppetFright,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.FogLionarchBody,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.FogLionarchHead,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.PorcelainPicket,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.StonePicket,
    base: Rarity.Legendary,
  },
  { thing: Thing.AureatePicket, base: Rarity.Legendary },
  {
    thing: Thing.JadeNetherSerpent,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.BloomburstPuppet,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.ChopChopHeadless,
    base: Rarity.Legendary,
    aliases: ["Headless"],
  },
  {
    thing: Thing.ChopChopRightless,
    base: Rarity.Legendary,
    aliases: ["Rightless"],
  },
  { thing: Thing.LottieLost, base: Rarity.Legendary },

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

  { thing: Thing.RageAgainstTheStatue, base: Rarity.Legendary },
  { thing: Thing.PilgrimsShell, base: Rarity.Legendary },
  {
    thing: Thing.SabercatProwler,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.SabercatReaver,
    base: Rarity.Legendary,
  },
  { thing: Thing.Ironhoof, base: Rarity.Legendary },
  {
    thing: Thing.ForbiddenBastion,
    base: Rarity.Legendary,
    members: [[Thing.PhantomForbiddenBastion]],
    aliases: ["Phantom: Forbidden Bastion"],
  },
  {
    thing: Thing.SkywatchLancer,
    base: Rarity.Legendary,
    members: [[Thing.PhantomSkywatchLancer]],
    aliases: ["Phantom: Skywatch Lancer"],
  },
  { thing: Thing.Kronablight, base: Rarity.Legendary },
  {
    thing: Thing.ReminiscenceKronaclaw,
    base: Rarity.Legendary,
    members: [[Thing.PhantomKronaclaw]],
    aliases: ["Phantom: Kronaclaw", "Kronaclaw"],
  },

  {
    thing: Thing.FloraReindeer,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.FrostbiteColeoid,
    base: Rarity.Legendary,
  },
  { thing: Thing.WindlashColeoid, base: Rarity.Legendary },
  {
    thing: Thing.FogLionarch,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.Formrender,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.Soulfrayer,
    base: Rarity.Legendary,
  },

  {
    thing: Thing.MiningReindeer,
    base: Rarity.Wuwillion,
  }
];
