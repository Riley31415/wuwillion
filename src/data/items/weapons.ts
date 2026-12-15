import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const WEAPONS: Entry[] = [
  // released weapons (no beta) off encore.moe's weapon list, `by` their type
  {
    thing: Thing.Variation,
    base: Rarity.Common,
    members: [[Thing.CeaselessAria]],
  },
  {
    thing: Thing.Discord,
    base: Rarity.Common,
    members: [[Thing.CeaselessAria]],
  },
  {
    thing: Thing.Overture,
    base: Rarity.Common,
    members: [[Thing.CeaselessAria]],
  },
  {
    thing: Thing.Cadenza,
    base: Rarity.Common,
    members: [[Thing.CeaselessAria]],
  },
  {
    thing: Thing.Marcato,
    base: Rarity.Common,
    members: [[Thing.CeaselessAria]],
  },
  {
    thing: Thing.HeliosCleaver,
    base: Rarity.Common,
    members: [[Thing.PlasmaRecoiler]],
  },
  {
    thing: Thing.LunarCutter,
    base: Rarity.Common,
    members: [[Thing.Oath], [Thing.Preordained]],
  },
  {
    thing: Thing.CommandoOfConviction,
    base: Rarity.Common,
    members: [[Thing.Unyielding]],
  },
  {
    thing: Thing.Autumntrace,
    base: Rarity.Common,
    members: [[Thing.EdgeDirection]],
  },

  {
    thing: Thing.Augment,
    base: Rarity.Common,
    members: [
      [Thing.ForgivingResilience],
    ],
  },
  {
    thing: Thing.HollowMirage,
    base: Rarity.Common,
    members: [[Thing.IronArmor], [Thing.CelestialBlessing]],
  },
  {
    thing: Thing.CometFlare,
    base: Rarity.Common,
    members: [[Thing.LuminousProtection]],
  },
  {
    thing: Thing.Novaburst,
    base: Rarity.Common,
    members: [[Thing.EverChanging]],
  },
  {
    thing: Thing.Stonard,
    base: Rarity.Common,
    members: [[Thing.Wallbreaker]],
  },
  {
    thing: Thing.Lumingloss,
    base: Rarity.Common,
    members: [[Thing.PaleGale]],
  },
  {
    thing: Thing.Thunderbolt,
    base: Rarity.Common,
    members: [[Thing.Unstoppable]],
  },
  {
    thing: Thing.SwordNo18,
    base: Rarity.Uncommon,
    members: [[Thing.Daybreak]] },
  {
    thing: Thing.BroadbladeNo41,
    base: Rarity.Uncommon,
    members: [[Thing.Veteran]] },

  {
    thing: Thing.RectifierNo25,
    base: Rarity.Rare,
    members: [[Thing.Dawnbringer]] },
  {
    thing: Thing.PistolsNo26,
    base: Rarity.Rare,
    members: [[Thing.Omniscient]] },
  {
    thing: Thing.GauntletsNo21D,
    base: Rarity.Rare,
    members: [[Thing.Mastermind]] },
  {
    thing: Thing.JinzhouKeeper,
    base: Rarity.Rare,
    members: [[Thing.Guardian]],
  },
  {
    thing: Thing.AmityAccord,
    base: Rarity.Rare,
    members: [[Thing.Camaraderie]],
  },
  {
    thing: Thing.UndyingFlame,
    base: Rarity.Rare,
    members: [[Thing.Loyalty]],
  },
  {
    thing: Thing.WaningRedshift,
    base: Rarity.Rare,
    members: [[Thing.IntergalacticGaze]],
  },
  {
    thing: Thing.EndlessCollapse,
    base: Rarity.Rare,
    members: [[Thing.IntergalacticGaze]],
  },
  {
    thing: Thing.RelativisticJet,
    base: Rarity.Rare,
    members: [[Thing.IntergalacticGaze]],
  },
  {
    thing: Thing.CelestialSpiral,
    base: Rarity.Rare,
    members: [[Thing.IntergalacticGaze]],
  },
  {
    thing: Thing.FusionAccretion,
    base: Rarity.Rare,
    members: [[Thing.IntergalacticGaze]],
  },

  {
    thing: Thing.MeditationsOnMercy,
    base: Rarity.Legendary,
    members: [[Thing.Rhetoric]] },
  {
    thing: Thing.FablesOfWisdom,
    base: Rarity.Legendary,
    members: [[Thing.Rhetoric]] },
  {
    thing: Thing.RomanceInFarewell,
    base: Rarity.Legendary,
    members: [[Thing.Rhetoric]] },
  {
    thing: Thing.LegendOfDrunkenHero,
    base: Rarity.Legendary,
    members: [[Thing.Rhetoric]] },
  {
    thing: Thing.WaltzInMasquerade,
    base: Rarity.Legendary,
    members: [[Thing.Rhetoric]] },
  {
    thing: Thing.CallOfTheAbyss,
    base: Rarity.Legendary,
    members: [[Thing.PoleOfTheCelestialDome]] },

  {
    thing: Thing.AureateZenith,
    base: Rarity.Legendary,
    members: [[Thing.OathOfTideHunters]],
  },
  {
    thing: Thing.FeatherEdge,
    base: Rarity.Legendary,
    members: [[Thing.OathOfTideHunters]],
  },
  {
    thing: Thing.SolarFlame,
    base: Rarity.Legendary,
    members: [[Thing.OathOfTideHunters]],
  },
  {
    thing: Thing.AetherStrike,
    base: Rarity.Legendary,
    members: [[Thing.OathOfTideHunters]],
  },
  {
    thing: Thing.RadiantDawn,
    base: Rarity.Legendary,
    members: [[Thing.OathOfTideHunters]],
  },
  {
    thing: Thing.SomnoireAnchor,
    base: Rarity.Legendary,
    members: [[Thing.Hiss], [Thing.Meow]],
  },
  {
    thing: Thing.OceansGift,
    base: Rarity.Legendary,
    members: [[Thing.FishCatch]],
  },

  {
    thing: Thing.DauntlessEvernight,
    base: Rarity.Wuwillion,
    members: [[Thing.Battlebound]],
  },

  // the limited banner signatures, and Aero Rover's; the One in a Wuwillion is Rover's, forgotten as a signature
  {
    thing: Thing.Stringmaster,
    base: Rarity.Common,
    members: [[Thing.ElectricAmplification]],
  },
  {
    thing: Thing.VerdantSummit,
    base: Rarity.Common,
    members: [[Thing.Swordsworn]],
  },
  {
    thing: Thing.AgesOfHarvest,
    base: Rarity.Common,
    members: [
      [Thing.DivineBlessing], [Thing.AgelessMarking], [Thing.EtherealEndowment],
    ],
  },
  {
    thing: Thing.StellarSymphony,
    base: Rarity.Common,
    members: [[Thing.AstralEvolvement]],
  },
  {
    thing: Thing.RedSpring,
    base: Rarity.Common,
    members: [[Thing.BeyondTheCycle]],
  },
  {
    thing: Thing.BlazingBrilliance,
    base: Rarity.Common,
    members: [
      [Thing.CrimsonPhoenix], [Thing.SearingFeather],
    ],
  },

  {
    thing: Thing.TheLastDance,
    base: Rarity.Common,
    members: [
      [Thing.SilentEulogy],
    ],
  },
  {
    thing: Thing.RimeDrapedSprouts,
    base: Rarity.Rare,
    members: [
      [Thing.Panorama],
    ],
  },
  {
    thing: Thing.VeritysHandle,
    base: Rarity.Uncommon,
    members: [[Thing.AdVeritatem]],
  },
  {
    thing: Thing.LetheanElegy,
    base: Rarity.Common,
    members: [
      [Thing.UnderworldRequiem],
    ],
  },
  {
    thing: Thing.DefiersThorn,
    base: Rarity.Common,
    members: [
      [Thing.AFreeKnightsTarantella],
    ],
  },
  {
    thing: Thing.ThunderflareDominion,
    base: Rarity.Common,
    members: [
      [Thing.ThunderblazeEminence],
    ],
  },
  {
    thing: Thing.MoongazersSigil,
    base: Rarity.Common,
    members: [
      [Thing.PleniluneRadiance],
    ],
  },
  {
    thing: Thing.LuminousHymn,
    base: Rarity.Common,
    members: [
      [Thing.HomebuildersAnthem],
    ],
  },
  {
    thing: Thing.WhispersOfSirens,
    base: Rarity.Common,
    members: [
      [Thing.FromTheDeep], [Thing.GentleDream],
    ],
  },
  {
    thing: Thing.BlazingJustice,
    base: Rarity.Common,
    members: [
      [Thing.DarknessBreaker],
    ],
  },
  {
    thing: Thing.Tragicomedy,
    base: Rarity.Common,
    members: [
      [Thing.FoolsWarble],
    ],
  },

  {
    thing: Thing.UnflickeringValor,
    base: Rarity.Rare,
    members: [[Thing.LaughterPrevails]],
  },
  {
    thing: Thing.WoodlandAria,
    base: Rarity.Rare,
    members: [[Thing.LingeringSummerTune]],
  },
  {
    thing: Thing.WildfireMark,
    base: Rarity.Rare,
    members: [[Thing.BlazingStarfire]],
  },
  {
    thing: Thing.Kumokiri,
    base: Rarity.Rare,
    members: [[Thing.ThreadOfFate]],
  },
  {
    thing: Thing.LuxAndUmbra,
    base: Rarity.Rare,
    members: [[Thing.ToFireSheReturns]],
  },
  {
    thing: Thing.EverbrightPolestar,
    base: Rarity.Rare,
    members: [[Thing.Starchaser]],
  },
  {
    thing: Thing.EmeraldSentence,
    base: Rarity.Rare,
    members: [
      [Thing.WhenAHeartSettles], [Thing.BambooCleaver],
    ],
  },
  {
    thing: Thing.SpectrumBlaster,
    base: Rarity.Rare,
    members: [[Thing.AttendanceExemptionProtocol]],
  },
  {
    thing: Thing.StarfieldCalibrator,
    base: Rarity.Rare,
    members: [[Thing.DefiniteSolution]],
  },
  {
    thing: Thing.SkullThrasher,
    base: Rarity.Rare,
    members: [[Thing.WakefulLoner]],
  },

  {
    thing: Thing.Frostburn,
    base: Rarity.Legendary,
    members: [[Thing.SelfNoMore]],
  },
  {
    thing: Thing.AzureOath,
    base: Rarity.Legendary,
    members: [[Thing.Unbending]],
  },
  {
    thing: Thing.ForgedDwarfStar,
    base: Rarity.Legendary,
    members: [[Thing.Dissolution]],
  },
  {
    thing: Thing.SpectralTrigger,
    base: Rarity.Legendary,
    members: [[Thing.SunkenDream]],
  },
  {
    thing: Thing.ThousandfoldDeliverance,
    base: Rarity.Legendary,
    members: [
      [Thing.HarkSpiritsAndStars], [Thing.NaturesOrder], [Thing.CradleOfLife],
    ],
  },
  {
    thing: Thing.GlintOfClouds,
    base: Rarity.Legendary,
    members: [[Thing.EvilsScourge]],
  },
  {
    thing: Thing.FreezeFrame,
    base: Rarity.Legendary,
    members: [[Thing.LightsOffering]],
  },
  {
    thing: Thing.SolswornCiphers,
    base: Rarity.Legendary,
    members: [[Thing.Sunward]],
  },
  {
    thing: Thing.FirstlightsHerald,
    base: Rarity.Legendary,
    members: [
      [Thing.SpringWreath], [Thing.SnowTaint], [Thing.Ripples],
    ],
  },
  {
    thing: Thing.BloomingJadehaven,
    base: Rarity.Legendary,
    members: [[Thing.HundredfoldArtifice]],
  },
  {
    thing: Thing.UnspokenRue,
    base: Rarity.Legendary,
    members: [
      [Thing.LockedThunderTrappedRain], [Thing.BindingMind], [Thing.YearningMind],
    ],
  },

  {
    thing: Thing.Lullaby,
    base: Rarity.Legendary,
    members: [
      [Thing.DreamlandSolace], [Thing.SoothedSoul],
    ],
  },
  // 4.0's, Anna's (Kuro's Version Preview, Dec 11): its passive not yet shown
  {
    thing: Thing.NightmaresDesire,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.BloodpactsPledge,
    base: Rarity.Legendary,
    members: [
      [Thing.HarmoniousVibrancy],
    ],
  },

  {
    thing: Thing.DaybreakersSpine,
    base: Rarity.Wuwillion,
    members: [[Thing.SuturingDayline]],
  },

  // the launch standard five, one of which every player picked, and the 3.0 Synth standard five: asked only by type
  {
    thing: Thing.LustrousRazor,
    base: Rarity.Common,
    members: [[Thing.StormyResolution]],
  },
  {
    thing: Thing.EmeraldOfGenesis,
    base: Rarity.Common,
    members: [[Thing.StormyResolution]],
    aliases: ["EOG"],
  },
  {
    thing: Thing.StaticMist,
    base: Rarity.Common,
    members: [[Thing.StormyResolution]],
  },
  {
    thing: Thing.AbyssSurges,
    base: Rarity.Common,
    members: [[Thing.StormyResolution]],
  },
  {
    thing: Thing.CosmicRipples,
    base: Rarity.Common,
    members: [[Thing.StormyResolution]],
  },

  {
    thing: Thing.PhasicHomogenizer,
    base: Rarity.Uncommon,
    members: [[Thing.InsightBearer]],
  },

  {
    thing: Thing.RadianceCleaver,
    base: Rarity.Legendary,
    members: [[Thing.EdgeBreaker]],
  },
  {
    thing: Thing.LaserShearer,
    base: Rarity.Legendary,
    members: [[Thing.SignalCatcher]],
  },
  {
    thing: Thing.PulsationBracer,
    base: Rarity.Legendary,
    members: [[Thing.BarrierBreacher]],
  },
  {
    thing: Thing.BosonAstrolabe,
    base: Rarity.Legendary,
    members: [[Thing.PathObserver]],
  },

  // the 1-3★ weapons (encore.moe), asked only by type: the gacha's 3★ filler, the 2★ Tyro ones no one keeps,
  // and the 1★ Training one every new resonator arrives holding
  {
    thing: Thing.BroadbladeOfNight,
    base: Rarity.Legendary,
    members: [[Thing.Valiance]],
  },
  {
    thing: Thing.BroadbladeOfVoyager,
    base: Rarity.Legendary,
    members: [[Thing.LongJourney]],
  },
  {
    thing: Thing.GuardianBroadblade,
    base: Rarity.Legendary,
    members: [[Thing.Consensus]],
  },

  {
    thing: Thing.TyroBroadblade,
    base: Rarity.Legendary,
    members: [[Thing.Prologue]],
  },

  {
    thing: Thing.TrainingBroadblade,
    base: Rarity.Rare,
    members: [[Thing.Persevere]],
  },

  {
    thing: Thing.SwordOfNight,
    base: Rarity.Legendary,
    members: [[Thing.Valiance]],
  },
  {
    thing: Thing.SwordOfVoyager,
    base: Rarity.Legendary,
    members: [[Thing.Crusade]],
  },
  {
    thing: Thing.GuardianSword,
    base: Rarity.Legendary,
    members: [[Thing.Unified]],
  },

  {
    thing: Thing.TyroSword,
    base: Rarity.Legendary,
    members: [[Thing.Prologue]],
  },

  {
    thing: Thing.TrainingSword,
    base: Rarity.Rare,
    members: [[Thing.Persevere]],
  },

  {
    thing: Thing.PistolsOfNight,
    base: Rarity.Legendary,
    members: [[Thing.Valiance]],
  },
  {
    thing: Thing.PistolsOfVoyager,
    base: Rarity.Legendary,
    members: [[Thing.LongJourney]],
  },
  {
    thing: Thing.GuardianPistols,
    base: Rarity.Legendary,
    members: [[Thing.Unity]],
  },

  {
    thing: Thing.TyroPistols,
    base: Rarity.Legendary,
    members: [[Thing.Prologue]],
  },

  {
    thing: Thing.TrainingPistols,
    base: Rarity.Rare,
    members: [[Thing.Persevere]],
  },

  {
    thing: Thing.GauntletsOfNight,
    base: Rarity.Legendary,
    members: [[Thing.Valiance]],
  },
  {
    thing: Thing.GauntletsOfVoyager,
    base: Rarity.Legendary,
    members: [[Thing.Crusade]],
  },
  {
    thing: Thing.GuardianGauntlets,
    base: Rarity.Legendary,
    members: [[Thing.CollectiveStrength]],
  },

  {
    thing: Thing.TyroGauntlets,
    base: Rarity.Legendary,
    members: [[Thing.Prologue]],
  },

  {
    thing: Thing.TrainingGauntlets,
    base: Rarity.Rare,
    members: [[Thing.Persevere]],
  },

  {
    thing: Thing.RectifierOfNight,
    base: Rarity.Legendary,
    members: [[Thing.Valiance]],
  },
  {
    thing: Thing.RectifierOfVoyager,
    base: Rarity.Legendary,
    members: [[Thing.Crusade]],
  },
  {
    thing: Thing.GuardianRectifier,
    base: Rarity.Legendary,
    members: [[Thing.Companionship]],
  },

  {
    thing: Thing.TyroRectifier,
    base: Rarity.Legendary,
    members: [[Thing.Prologue]],
  },

  {
    thing: Thing.TrainingRectifier,
    base: Rarity.Rare,
    members: [[Thing.Persevere]],
  },

  {
    thing: Thing.OriginiteTypeI,
    base: Rarity.Legendary,
    aliases: ["Originite"],
    members: [[Thing.Temperance]],
  },
  {
    thing: Thing.OriginiteTypeII,
    base: Rarity.Legendary,
    aliases: ["Originite"],
    members: [[Thing.Vanquish]],
  },
  {
    thing: Thing.OriginiteTypeIII,
    base: Rarity.Legendary,
    aliases: ["Originite"],
    members: [[Thing.Alarcrity]],
  },
  {
    thing: Thing.OriginiteTypeIV,
    base: Rarity.Legendary,
    aliases: ["Originite"],
    members: [[Thing.Rejuvinate]],
  },
  {
    thing: Thing.OriginiteTypeV,
    base: Rarity.Legendary,
    aliases: ["Originite"],
    members: [[Thing.AugmentPassive]],
  },

  {
    thing: Thing.BeguilingMelody,
    base: Rarity.Legendary,
    members: [[Thing.GracefulTouch]],
  }
];
