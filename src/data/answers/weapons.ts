import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { Resonator } from "./resonators.js";
import { WeaponTag } from "./weapon-tags.js";
import { WeaponType } from "./weapon-types.js";

/** the weapons: each the answer of its name */
export enum Weapon {
  Variation = "Variation",
  Discord = "Discord",
  Overture = "Overture",
  Cadenza = "Cadenza",
  Marcato = "Marcato",
  HeliosCleaver = "Helios Cleaver",
  LunarCutter = "Lunar Cutter",
  CommandoOfConviction = "Commando of Conviction",
  Autumntrace = "Autumntrace",
  Augment = "Augment",
  HollowMirage = "Hollow Mirage",
  CometFlare = "Comet Flare",
  Novaburst = "Novaburst",
  Stonard = "Stonard",
  Lumingloss = "Lumingloss",
  Thunderbolt = "Thunderbolt",
  SwordNo18 = "Sword#18",
  BroadbladeNo41 = "Broadblade#41",
  RectifierNo25 = "Rectifier#25",
  PistolsNo26 = "Pistols#26",
  GauntletsNo21D = "Gauntlets#21D",
  JinzhouKeeper = "Jinzhou Keeper",
  AmityAccord = "Amity Accord",
  UndyingFlame = "Undying Flame",
  WaningRedshift = "Waning Redshift",
  EndlessCollapse = "Endless Collapse",
  RelativisticJet = "Relativistic Jet",
  CelestialSpiral = "Celestial Spiral",
  FusionAccretion = "Fusion Accretion",
  MeditationsOnMercy = "Meditations on Mercy",
  FablesOfWisdom = "Fables of Wisdom",
  RomanceInFarewell = "Romance in Farewell",
  LegendOfDrunkenHero = "Legend of Drunken Hero",
  WaltzInMasquerade = "Waltz in Masquerade",
  CallOfTheAbyss = "Call of the Abyss",
  AureateZenith = "Aureate Zenith",
  FeatherEdge = "Feather Edge",
  SolarFlame = "Solar Flame",
  AetherStrike = "Aether Strike",
  RadiantDawn = "Radiant Dawn",
  SomnoireAnchor = "Somnoire Anchor",
  OceansGift = "Ocean's Gift",
  DauntlessEvernight = "Dauntless Evernight",
  Stringmaster = "Stringmaster",
  VerdantSummit = "Verdant Summit",
  AgesOfHarvest = "Ages of Harvest",
  StellarSymphony = "Stellar Symphony",
  RedSpring = "Red Spring",
  BlazingBrilliance = "Blazing Brilliance",
  TheLastDance = "The Last Dance",
  RimeDrapedSprouts = "Rime-Draped Sprouts",
  VeritysHandle = "Verity's Handle",
  LetheanElegy = "Lethean Elegy",
  DefiersThorn = "Defier's Thorn",
  ThunderflareDominion = "Thunderflare Dominion",
  MoongazersSigil = "Moongazer's Sigil",
  LuminousHymn = "Luminous Hymn",
  WhispersOfSirens = "Whispers of Sirens",
  BlazingJustice = "Blazing Justice",
  Tragicomedy = "Tragicomedy",
  UnflickeringValor = "Unflickering Valor",
  WoodlandAria = "Woodland Aria",
  WildfireMark = "Wildfire Mark",
  Kumokiri = "Kumokiri",
  LuxAndUmbra = "Lux & Umbra",
  EverbrightPolestar = "Everbright Polestar",
  EmeraldSentence = "Emerald Sentence",
  SpectrumBlaster = "Spectrum Blaster",
  DaybreakersSpine = "Daybreaker's Spine",
  StarfieldCalibrator = "Starfield Calibrator",
  SkullThrasher = "Skull Thrasher",
  Frostburn = "Frostburn",
  AzureOath = "Azure Oath",
  ForgedDwarfStar = "Forged Dwarf Star",
  SpectralTrigger = "Spectral Trigger",
  ThousandfoldDeliverance = "Thousandfold Deliverance",
  GlintOfClouds = "Glint of Clouds",
  FreezeFrame = "Freeze Frame",
  SolswornCiphers = "Solsworn Ciphers",
  FirstlightsHerald = "Firstlight's Herald",
  BloomingJadehaven = "Blooming Jadehaven",
  UnspokenRue = "Unspoken Rue",
  Lullaby = "Lullaby",
  BloodpactsPledge = "Bloodpact's Pledge",
  LustrousRazor = "Lustrous Razor",
  EmeraldOfGenesis = "Emerald of Genesis",
  StaticMist = "Static Mist",
  AbyssSurges = "Abyss Surges",
  CosmicRipples = "Cosmic Ripples",
  PhasicHomogenizer = "Phasic Homogenizer",
  RadianceCleaver = "Radiance Cleaver",
  LaserShearer = "Laser Shearer",
  PulsationBracer = "Pulsation Bracer",
  BosonAstrolabe = "Boson Astrolabe",
  BroadbladeOfNight = "Broadblade of Night",
  BroadbladeOfVoyager = "Broadblade of Voyager",
  GuardianBroadblade = "Guardian Broadblade",
  TyroBroadblade = "Tyro Broadblade",
  TrainingBroadblade = "Training Broadblade",
  SwordOfNight = "Sword of Night",
  SwordOfVoyager = "Sword of Voyager",
  GuardianSword = "Guardian Sword",
  TyroSword = "Tyro Sword",
  TrainingSword = "Training Sword",
  PistolsOfNight = "Pistols of Night",
  PistolsOfVoyager = "Pistols of Voyager",
  GuardianPistols = "Guardian Pistols",
  TyroPistols = "Tyro Pistols",
  TrainingPistols = "Training Pistols",
  GauntletsOfNight = "Gauntlets of Night",
  GauntletsOfVoyager = "Gauntlets of Voyager",
  GuardianGauntlets = "Guardian Gauntlets",
  TyroGauntlets = "Tyro Gauntlets",
  TrainingGauntlets = "Training Gauntlets",
  RectifierOfNight = "Rectifier of Night",
  RectifierOfVoyager = "Rectifier of Voyager",
  GuardianRectifier = "Guardian Rectifier",
  TyroRectifier = "Tyro Rectifier",
  TrainingRectifier = "Training Rectifier",
  OriginiteTypeI = "Originite: Type I",
  OriginiteTypeII = "Originite: Type II",
  OriginiteTypeIII = "Originite: Type III",
  OriginiteTypeIV = "Originite: Type IV",
  OriginiteTypeV = "Originite: Type V",
  BeguilingMelody = "Beguiling Melody",
}

export const WEAPONS: Answer[] = [
  // released weapons (no beta) off encore.moe's weapon list, `by` their type
  { name: Weapon.Variation, base: Rarity.Common, tags: [[WeaponTag.FourStar], [WeaponType.Rectifier]] },
  { name: Weapon.Discord, base: Rarity.Common, tags: [[WeaponTag.FourStar], [WeaponType.Broadblade]] },
  { name: Weapon.Overture, base: Rarity.Common, tags: [[WeaponTag.FourStar], [WeaponType.Sword]] },
  { name: Weapon.Cadenza, base: Rarity.Common, tags: [[WeaponTag.FourStar], [WeaponType.Pistols]] },
  { name: Weapon.Marcato, base: Rarity.Common, tags: [[WeaponTag.FourStar], [WeaponType.Gauntlets]] },
  { name: Weapon.HeliosCleaver, base: Rarity.Common, tags: [[WeaponTag.FourStar], [WeaponType.Broadblade]] },
  { name: Weapon.LunarCutter, base: Rarity.Common, tags: [[WeaponTag.FourStar], [WeaponType.Sword]] },
  { name: Weapon.CommandoOfConviction, base: Rarity.Common, tags: [[WeaponTag.FourStar], [WeaponType.Sword]] },
  {
    name: Weapon.Autumntrace,
    base: Rarity.Common,
    tags: [[WeaponTag.FourStar], [WeaponType.Broadblade], [WeaponTag.BattlePass]],
  },

  {
    name: Weapon.Augment,
    base: Rarity.Common,
    tags: [
      [WeaponTag.FourStar], [WeaponType.Rectifier], [WeaponTag.BattlePass, Rarity.Rare],
    ],
  },
  { name: Weapon.HollowMirage, base: Rarity.Common, tags: [[WeaponTag.FourStar], [WeaponType.Gauntlets]] },
  { name: Weapon.CometFlare, base: Rarity.Common, tags: [[WeaponTag.FourStar], [WeaponType.Rectifier]] },
  { name: Weapon.Novaburst, base: Rarity.Common, tags: [[WeaponTag.FourStar], [WeaponType.Pistols]] },
  {
    name: Weapon.Stonard,
    base: Rarity.Common,
    tags: [[WeaponTag.FourStar], [WeaponType.Gauntlets], [WeaponTag.BattlePass]],
  },
  {
    name: Weapon.Lumingloss,
    base: Rarity.Common,
    tags: [[WeaponTag.FourStar], [WeaponType.Sword], [WeaponTag.BattlePass, Rarity.Rare]],
  },
  {
    name: Weapon.Thunderbolt,
    base: Rarity.Common,
    tags: [[WeaponTag.FourStar], [WeaponType.Pistols], [WeaponTag.BattlePass]],
  },
  { name: Weapon.SwordNo18, base: Rarity.Uncommon, tags: [[WeaponTag.FourStar], [WeaponType.Sword, Rarity.Common]] },
  {
    name: Weapon.BroadbladeNo41,
    base: Rarity.Uncommon,
    tags: [[WeaponTag.FourStar], [WeaponType.Broadblade, Rarity.Common]],
  },

  { name: Weapon.RectifierNo25, base: Rarity.Rare, tags: [[WeaponTag.FourStar], [WeaponType.Rectifier]] },
  { name: Weapon.PistolsNo26, base: Rarity.Rare, tags: [[WeaponTag.FourStar], [WeaponType.Pistols]] },
  { name: Weapon.GauntletsNo21D, base: Rarity.Rare, tags: [[WeaponTag.FourStar], [WeaponType.Gauntlets]] },
  { name: Weapon.JinzhouKeeper, base: Rarity.Rare, tags: [[WeaponTag.FourStar], [WeaponType.Rectifier]] },
  { name: Weapon.AmityAccord, base: Rarity.Rare, tags: [[WeaponTag.FourStar], [WeaponType.Gauntlets]] },
  { name: Weapon.UndyingFlame, base: Rarity.Rare, tags: [[WeaponTag.FourStar], [WeaponType.Pistols]] },
  { name: Weapon.WaningRedshift, base: Rarity.Rare, tags: [[WeaponTag.FourStar], [WeaponType.Broadblade]] },
  { name: Weapon.EndlessCollapse, base: Rarity.Rare, tags: [[WeaponTag.FourStar], [WeaponType.Sword]] },
  { name: Weapon.RelativisticJet, base: Rarity.Rare, tags: [[WeaponTag.FourStar], [WeaponType.Pistols]] },
  { name: Weapon.CelestialSpiral, base: Rarity.Rare, tags: [[WeaponTag.FourStar], [WeaponType.Gauntlets]] },
  { name: Weapon.FusionAccretion, base: Rarity.Rare, tags: [[WeaponTag.FourStar], [WeaponType.Rectifier]] },

  { name: Weapon.MeditationsOnMercy, base: Rarity.Legendary, tags: [[WeaponTag.FourStar], [WeaponType.Broadblade]] },
  { name: Weapon.FablesOfWisdom, base: Rarity.Legendary, tags: [[WeaponTag.FourStar], [WeaponType.Sword]] },
  {
    name: Weapon.RomanceInFarewell,
    base: Rarity.Legendary,
    tags: [[WeaponTag.FourStar], [WeaponType.Pistols, Rarity.Wuwillion]],
  },
  { name: Weapon.LegendOfDrunkenHero, base: Rarity.Legendary, tags: [[WeaponTag.FourStar], [WeaponType.Gauntlets]] },
  { name: Weapon.WaltzInMasquerade, base: Rarity.Legendary, tags: [[WeaponTag.FourStar], [WeaponType.Rectifier]] },
  {
    name: Weapon.CallOfTheAbyss,
    base: Rarity.Legendary,
    tags: [[WeaponTag.FourStar], [WeaponType.Rectifier, Rarity.Wuwillion]],
  },

  {
    name: Weapon.AureateZenith,
    base: Rarity.Legendary,
    tags: [[WeaponTag.FourStar], [WeaponType.Broadblade], [WeaponTag.BattlePass]],
  },
  {
    name: Weapon.FeatherEdge,
    base: Rarity.Legendary,
    tags: [[WeaponTag.FourStar], [WeaponType.Sword], [WeaponTag.BattlePass]],
  },
  {
    name: Weapon.SolarFlame,
    base: Rarity.Legendary,
    tags: [[WeaponTag.FourStar], [WeaponType.Pistols], [WeaponTag.BattlePass]],
  },
  {
    name: Weapon.AetherStrike,
    base: Rarity.Legendary,
    tags: [[WeaponTag.FourStar], [WeaponType.Gauntlets], [WeaponTag.BattlePass]],
  },
  {
    name: Weapon.RadiantDawn,
    base: Rarity.Legendary,
    tags: [[WeaponTag.FourStar], [WeaponType.Rectifier], [WeaponTag.BattlePass]],
  },
  {
    name: Weapon.SomnoireAnchor,
    base: Rarity.Legendary,
    tags: [[WeaponTag.FourStar], [WeaponType.Sword, Rarity.Wuwillion]],
  },
  { name: Weapon.OceansGift, base: Rarity.Legendary, tags: [[WeaponTag.FourStar], [WeaponType.Rectifier]] },

  {
    name: Weapon.DauntlessEvernight,
    base: Rarity.Wuwillion,
    tags: [[WeaponTag.FourStar], [WeaponType.Broadblade, Rarity.Legendary]],
  },

  // the limited banner signatures, and Aero Rover's; the One in a Wuwillion is Rover's, forgotten as a signature
  {
    name: Weapon.Stringmaster,
    base: Rarity.Common,
    tags: [[WeaponTag.Signature], [Resonator.Yinlin], [WeaponTag.FiveStar], [WeaponType.Rectifier]],
  },
  {
    name: Weapon.VerdantSummit,
    base: Rarity.Common,
    tags: [[WeaponTag.Signature], [Resonator.Jiyan], [WeaponTag.FiveStar], [WeaponType.Broadblade]],
  },
  {
    name: Weapon.AgesOfHarvest,
    base: Rarity.Common,
    tags: [[WeaponTag.Signature], [Resonator.Jinhsi], [WeaponTag.FiveStar], [WeaponType.Broadblade]],
  },
  {
    name: Weapon.StellarSymphony,
    base: Rarity.Common,
    tags: [[WeaponTag.Signature], [Resonator.Shorekeeper], [WeaponTag.FiveStar], [WeaponType.Rectifier]],
  },
  {
    name: Weapon.RedSpring,
    base: Rarity.Common,
    tags: [[WeaponTag.Signature], [Resonator.Camellya], [WeaponTag.FiveStar], [WeaponType.Sword]],
  },
  {
    name: Weapon.BlazingBrilliance,
    base: Rarity.Common,
    tags: [[WeaponTag.Signature], [Resonator.Changli], [WeaponTag.FiveStar], [WeaponType.Sword]],
  },

  {
    name: Weapon.TheLastDance,
    base: Rarity.Common,
    tags: [
      [WeaponTag.Signature], [Resonator.Carlotta, Rarity.Uncommon], [WeaponTag.FiveStar, Rarity.Uncommon],
      [WeaponType.Pistols],
    ],
  },
  {
    name: Weapon.RimeDrapedSprouts,
    base: Rarity.Rare,
    tags: [
      [WeaponTag.Signature], [Resonator.Zhezhi, Rarity.Uncommon], [WeaponTag.FiveStar, Rarity.Uncommon],
      [WeaponType.Rectifier],
    ],
  },
  {
    name: Weapon.VeritysHandle,
    base: Rarity.Uncommon,
    tags: [[WeaponTag.Signature], [Resonator.XiangliYao], [WeaponTag.FiveStar], [WeaponType.Gauntlets, Rarity.Rare]],
  },
  {
    name: Weapon.LetheanElegy,
    base: Rarity.Common,
    tags: [
      [WeaponTag.Signature], [Resonator.Phrolova, Rarity.Uncommon], [WeaponTag.FiveStar, Rarity.Uncommon],
      [WeaponType.Rectifier],
    ],
  },
  {
    name: Weapon.DefiersThorn,
    base: Rarity.Common,
    tags: [
      [WeaponTag.Signature], [Resonator.Cartethyia, Rarity.Uncommon], [WeaponTag.FiveStar, Rarity.Uncommon],
      [WeaponType.Sword],
    ],
  },
  {
    name: Weapon.ThunderflareDominion,
    base: Rarity.Common,
    tags: [
      [WeaponTag.Signature], [Resonator.Augusta, Rarity.Uncommon], [WeaponTag.FiveStar, Rarity.Uncommon],
      [WeaponType.Broadblade],
    ],
  },
  {
    name: Weapon.MoongazersSigil,
    base: Rarity.Common,
    tags: [
      [WeaponTag.Signature], [Resonator.Iuno, Rarity.Uncommon], [WeaponTag.FiveStar, Rarity.Uncommon],
      [WeaponType.Gauntlets],
    ],
  },
  {
    name: Weapon.LuminousHymn,
    base: Rarity.Common,
    tags: [
      [WeaponTag.Signature], [Resonator.Phoebe, Rarity.Uncommon], [WeaponTag.FiveStar, Rarity.Uncommon],
      [WeaponType.Rectifier],
    ],
  },
  {
    name: Weapon.WhispersOfSirens,
    base: Rarity.Common,
    tags: [
      [WeaponTag.Signature], [Resonator.Cantarella, Rarity.Uncommon], [WeaponTag.FiveStar, Rarity.Uncommon],
      [WeaponType.Rectifier],
    ],
  },
  {
    name: Weapon.BlazingJustice,
    base: Rarity.Common,
    tags: [
      [WeaponTag.Signature], [Resonator.Zani, Rarity.Uncommon], [WeaponTag.FiveStar, Rarity.Uncommon],
      [WeaponType.Gauntlets],
    ],
  },
  {
    name: Weapon.Tragicomedy,
    base: Rarity.Common,
    tags: [
      [WeaponTag.Signature], [Resonator.Roccia, Rarity.Uncommon], [WeaponTag.FiveStar, Rarity.Uncommon],
      [WeaponType.Gauntlets],
    ],
  },

  {
    name: Weapon.UnflickeringValor,
    base: Rarity.Rare,
    tags: [[WeaponTag.Signature], [Resonator.Brant], [WeaponTag.FiveStar], [WeaponType.Sword]],
  },
  {
    name: Weapon.WoodlandAria,
    base: Rarity.Rare,
    tags: [[WeaponTag.Signature], [Resonator.Ciaccona], [WeaponTag.FiveStar], [WeaponType.Pistols]],
  },
  {
    name: Weapon.WildfireMark,
    base: Rarity.Rare,
    tags: [[WeaponTag.Signature], [Resonator.Lupa], [WeaponTag.FiveStar], [WeaponType.Broadblade]],
  },
  {
    name: Weapon.Kumokiri,
    base: Rarity.Rare,
    tags: [[WeaponTag.Signature], [Resonator.Chisa], [WeaponTag.FiveStar], [WeaponType.Broadblade]],
  },
  {
    name: Weapon.LuxAndUmbra,
    base: Rarity.Rare,
    tags: [[WeaponTag.Signature], [Resonator.Galbrena], [WeaponTag.FiveStar], [WeaponType.Pistols]],
  },
  {
    name: Weapon.EverbrightPolestar,
    base: Rarity.Rare,
    tags: [[WeaponTag.Signature], [Resonator.Aemeath], [WeaponTag.FiveStar], [WeaponType.Sword]],
  },
  {
    name: Weapon.EmeraldSentence,
    base: Rarity.Rare,
    tags: [[WeaponTag.Signature], [Resonator.Qiuyuan], [WeaponTag.FiveStar], [WeaponType.Sword]],
  },
  {
    name: Weapon.SpectrumBlaster,
    base: Rarity.Rare,
    tags: [[WeaponTag.Signature], [Resonator.Lynae], [WeaponTag.FiveStar], [WeaponType.Pistols]],
  },
  {
    name: Weapon.DaybreakersSpine,
    base: Rarity.Rare,
    tags: [[WeaponTag.Signature], [Resonator.LuukHerssen], [WeaponTag.FiveStar], [WeaponType.Gauntlets]],
  },
  {
    name: Weapon.StarfieldCalibrator,
    base: Rarity.Rare,
    tags: [[WeaponTag.Signature], [Resonator.Mornye], [WeaponTag.FiveStar], [WeaponType.Broadblade]],
  },
  {
    name: Weapon.SkullThrasher,
    base: Rarity.Rare,
    tags: [[WeaponTag.Signature], [Resonator.Rebecca], [WeaponTag.FiveStar], [WeaponType.Pistols]],
  },

  {
    name: Weapon.Frostburn,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Signature], [Resonator.Hiyuki], [WeaponTag.FiveStar], [WeaponType.Sword]],
  },
  {
    name: Weapon.AzureOath,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Signature], [Resonator.YangyangXuanling], [WeaponTag.FiveStar], [WeaponType.Sword]],
  },
  {
    name: Weapon.ForgedDwarfStar,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Signature], [Resonator.Denia], [WeaponTag.FiveStar], [WeaponType.Rectifier]],
  },
  {
    name: Weapon.SpectralTrigger,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Signature], [Resonator.Lucy], [WeaponTag.FiveStar], [WeaponType.Pistols]],
  },
  {
    name: Weapon.ThousandfoldDeliverance,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Signature], [Resonator.Jingran], [WeaponTag.FiveStar], [WeaponType.Broadblade]],
  },
  {
    name: Weapon.GlintOfClouds,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Signature], [Resonator.Qingxiao], [WeaponTag.FiveStar], [WeaponType.Sword]],
  },
  {
    name: Weapon.FreezeFrame,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Signature], [Resonator.Lucilla], [WeaponTag.FiveStar], [WeaponType.Rectifier]],
  },
  {
    name: Weapon.SolswornCiphers,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Signature], [Resonator.Sigrika], [WeaponTag.FiveStar], [WeaponType.Gauntlets]],
  },
  {
    name: Weapon.FirstlightsHerald,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Signature], [Resonator.Suisui], [WeaponTag.FiveStar], [WeaponType.Rectifier]],
  },
  {
    name: Weapon.BloomingJadehaven,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Signature], [Resonator.Hsin], [WeaponTag.FiveStar], [WeaponType.Rectifier]],
  },
  {
    name: Weapon.UnspokenRue,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Signature], [Resonator.Suoming], [WeaponTag.FiveStar], [WeaponType.Sword]],
  },

  {
    name: Weapon.Lullaby,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Signature], [Resonator.Lily], [WeaponTag.FiveStar], [WeaponType.Pistols]],
  },

  {
    name: Weapon.BloodpactsPledge,
    base: Rarity.Wuwillion,
    tags: [[WeaponTag.Signature], [Resonator.RoverAero], [WeaponTag.FiveStar], [WeaponType.Sword, Rarity.Legendary]],
  },

  // the launch standard five, one of which every player picked, and the 3.0 Synth standard five: asked only by type
  {
    name: Weapon.LustrousRazor,
    base: Rarity.Common,
    tags: [[WeaponTag.Standard], [WeaponTag.FiveStar], [WeaponType.Broadblade]],
  },
  {
    name: Weapon.EmeraldOfGenesis,
    base: Rarity.Common,
    tags: [[WeaponTag.Standard], [WeaponTag.FiveStar], [WeaponType.Sword]],
    aliases: ["EOG"],
  },
  {
    name: Weapon.StaticMist,
    base: Rarity.Common,
    tags: [[WeaponTag.Standard], [WeaponTag.FiveStar], [WeaponType.Pistols]],
  },
  {
    name: Weapon.AbyssSurges,
    base: Rarity.Common,
    tags: [[WeaponTag.Standard], [WeaponTag.FiveStar], [WeaponType.Gauntlets]],
  },
  {
    name: Weapon.CosmicRipples,
    base: Rarity.Common,
    tags: [[WeaponTag.Standard], [WeaponTag.FiveStar], [WeaponType.Rectifier]],
  },

  {
    name: Weapon.PhasicHomogenizer,
    base: Rarity.Uncommon,
    tags: [[WeaponTag.Standard], [WeaponTag.FiveStar], [WeaponType.Pistols, Rarity.Rare]],
  },

  {
    name: Weapon.RadianceCleaver,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Standard], [WeaponTag.FiveStar], [WeaponType.Broadblade]],
  },
  {
    name: Weapon.LaserShearer,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Standard], [WeaponTag.FiveStar], [WeaponType.Sword]],
  },
  {
    name: Weapon.PulsationBracer,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Standard], [WeaponTag.FiveStar], [WeaponType.Gauntlets]],
  },
  {
    name: Weapon.BosonAstrolabe,
    base: Rarity.Legendary,
    tags: [[WeaponTag.Standard], [WeaponTag.FiveStar], [WeaponType.Rectifier]],
  },

  // the 1-3★ weapons (encore.moe), asked only by type: the gacha's 3★ filler, the 2★ Tyro ones no one keeps,
  // and the 1★ Training one every new resonator arrives holding
  { name: Weapon.BroadbladeOfNight, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Broadblade]] },
  { name: Weapon.BroadbladeOfVoyager, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Broadblade]] },
  { name: Weapon.GuardianBroadblade, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Broadblade]] },

  { name: Weapon.TyroBroadblade, base: Rarity.Legendary, tags: [[WeaponTag.TwoStar], [WeaponType.Broadblade]] },

  {
    name: Weapon.TrainingBroadblade,
    base: Rarity.Rare,
    tags: [[WeaponTag.OneStar], [WeaponType.Broadblade, Rarity.Uncommon]],
  },

  { name: Weapon.SwordOfNight, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Sword]] },
  { name: Weapon.SwordOfVoyager, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Sword]] },
  { name: Weapon.GuardianSword, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Sword]] },

  { name: Weapon.TyroSword, base: Rarity.Legendary, tags: [[WeaponTag.TwoStar], [WeaponType.Sword]] },

  { name: Weapon.TrainingSword, base: Rarity.Rare, tags: [[WeaponTag.OneStar], [WeaponType.Sword, Rarity.Uncommon]] },

  { name: Weapon.PistolsOfNight, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Pistols]] },
  { name: Weapon.PistolsOfVoyager, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Pistols]] },
  { name: Weapon.GuardianPistols, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Pistols]] },

  { name: Weapon.TyroPistols, base: Rarity.Legendary, tags: [[WeaponTag.TwoStar], [WeaponType.Pistols]] },

  {
    name: Weapon.TrainingPistols,
    base: Rarity.Rare,
    tags: [[WeaponTag.OneStar], [WeaponType.Pistols, Rarity.Uncommon]],
  },

  { name: Weapon.GauntletsOfNight, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Gauntlets]] },
  { name: Weapon.GauntletsOfVoyager, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Gauntlets]] },
  { name: Weapon.GuardianGauntlets, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Gauntlets]] },

  { name: Weapon.TyroGauntlets, base: Rarity.Legendary, tags: [[WeaponTag.TwoStar], [WeaponType.Gauntlets]] },

  {
    name: Weapon.TrainingGauntlets,
    base: Rarity.Rare,
    tags: [[WeaponTag.OneStar], [WeaponType.Gauntlets, Rarity.Uncommon]],
  },

  { name: Weapon.RectifierOfNight, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Rectifier]] },
  { name: Weapon.RectifierOfVoyager, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Rectifier]] },
  { name: Weapon.GuardianRectifier, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Rectifier]] },

  { name: Weapon.TyroRectifier, base: Rarity.Legendary, tags: [[WeaponTag.TwoStar], [WeaponType.Rectifier]] },

  {
    name: Weapon.TrainingRectifier,
    base: Rarity.Rare,
    tags: [[WeaponTag.OneStar], [WeaponType.Rectifier, Rarity.Uncommon]],
  },

  { name: Weapon.OriginiteTypeI, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Broadblade]] },
  { name: Weapon.OriginiteTypeII, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Sword]] },
  { name: Weapon.OriginiteTypeIII, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Pistols]] },
  {
    name: Weapon.OriginiteTypeIV,
    base: Rarity.Legendary,
    tags: [[WeaponTag.ThreeStar], [WeaponType.Gauntlets, Rarity.Wuwillion]],
  },
  { name: Weapon.OriginiteTypeV, base: Rarity.Legendary, tags: [[WeaponTag.ThreeStar], [WeaponType.Rectifier]] },

  {
    name: Weapon.BeguilingMelody,
    base: Rarity.Legendary,
    tags: [[WeaponTag.ThreeStar], [WeaponType.Broadblade, Rarity.Wuwillion]],
  },
];
