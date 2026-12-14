import type { Entry } from "../model.js";
import { Thing } from "../thing.js";

// a weapon's stars in the game, each owning its weapons; every weapon has its stars
export const WEAPON_RARITIES: Entry[] = [
  {
    thing: Thing.OneStarWeapon,
    members: [
      [Thing.TrainingBroadblade], [Thing.TrainingSword], [Thing.TrainingPistols], [Thing.TrainingGauntlets],
      [Thing.TrainingRectifier],
    ],
    aliases: ["1 Star Weapon", "1-star weapon"],
  },
  {
    thing: Thing.TwoStarWeapon,
    members: [
      [Thing.TyroBroadblade], [Thing.TyroSword], [Thing.TyroPistols], [Thing.TyroGauntlets], [Thing.TyroRectifier],
    ],
    aliases: ["2 Star Weapon", "2-star weapon"],
  },
  {
    thing: Thing.ThreeStarWeapon,
    members: [
      [Thing.BroadbladeOfNight], [Thing.BroadbladeOfVoyager], [Thing.GuardianBroadblade], [Thing.SwordOfNight],
      [Thing.SwordOfVoyager], [Thing.GuardianSword], [Thing.PistolsOfNight], [Thing.PistolsOfVoyager],
      [Thing.GuardianPistols], [Thing.GauntletsOfNight], [Thing.GauntletsOfVoyager], [Thing.GuardianGauntlets],
      [Thing.RectifierOfNight], [Thing.RectifierOfVoyager], [Thing.GuardianRectifier], [Thing.OriginiteTypeI],
      [Thing.OriginiteTypeII], [Thing.OriginiteTypeIII], [Thing.OriginiteTypeIV], [Thing.OriginiteTypeV],
      [Thing.BeguilingMelody],
    ],
    aliases: ["3 Star Weapon", "3-star weapon"],
  },
  {
    thing: Thing.FourStarWeapon,
    members: [
      [Thing.Variation], [Thing.Discord], [Thing.Overture], [Thing.Cadenza], [Thing.Marcato], [Thing.HeliosCleaver],
      [Thing.LunarCutter], [Thing.CommandoOfConviction], [Thing.Autumntrace], [Thing.Augment], [Thing.HollowMirage],
      [Thing.CometFlare], [Thing.Novaburst], [Thing.Stonard], [Thing.Lumingloss], [Thing.Thunderbolt],
      [Thing.SwordNo18], [Thing.BroadbladeNo41], [Thing.RectifierNo25], [Thing.PistolsNo26], [Thing.GauntletsNo21D],
      [Thing.JinzhouKeeper], [Thing.AmityAccord], [Thing.UndyingFlame], [Thing.WaningRedshift], [Thing.EndlessCollapse],
      [Thing.RelativisticJet], [Thing.CelestialSpiral], [Thing.FusionAccretion], [Thing.MeditationsOnMercy],
      [Thing.FablesOfWisdom], [Thing.RomanceInFarewell], [Thing.LegendOfDrunkenHero], [Thing.WaltzInMasquerade],
      [Thing.CallOfTheAbyss], [Thing.AureateZenith], [Thing.FeatherEdge], [Thing.SolarFlame], [Thing.AetherStrike],
      [Thing.RadiantDawn], [Thing.SomnoireAnchor], [Thing.OceansGift], [Thing.DauntlessEvernight],
    ],
    aliases: ["4 Star Weapon", "4-star weapon"],
  },
  {
    thing: Thing.FiveStarWeapon,
    members: [
      [Thing.Stringmaster], [Thing.VerdantSummit], [Thing.AgesOfHarvest], [Thing.StellarSymphony], [Thing.RedSpring],
      [Thing.BlazingBrilliance], [Thing.TheLastDance], [Thing.RimeDrapedSprouts], [Thing.VeritysHandle],
      [Thing.LetheanElegy], [Thing.DefiersThorn], [Thing.ThunderflareDominion], [Thing.MoongazersSigil],
      [Thing.LuminousHymn], [Thing.WhispersOfSirens], [Thing.BlazingJustice], [Thing.Tragicomedy],
      [Thing.UnflickeringValor], [Thing.WoodlandAria], [Thing.WildfireMark], [Thing.Kumokiri], [Thing.LuxAndUmbra],
      [Thing.EverbrightPolestar], [Thing.EmeraldSentence], [Thing.SpectrumBlaster], [Thing.StarfieldCalibrator],
      [Thing.SkullThrasher], [Thing.Frostburn], [Thing.AzureOath], [Thing.ForgedDwarfStar], [Thing.SpectralTrigger],
      [Thing.ThousandfoldDeliverance], [Thing.GlintOfClouds], [Thing.FreezeFrame], [Thing.SolswornCiphers],
      [Thing.FirstlightsHerald], [Thing.BloomingJadehaven], [Thing.UnspokenRue], [Thing.Lullaby],
      [Thing.NightmaresDesire], [Thing.BloodpactsPledge], [Thing.DaybreakersSpine], [Thing.LustrousRazor],
      [Thing.EmeraldOfGenesis], [Thing.StaticMist], [Thing.AbyssSurges], [Thing.CosmicRipples],
      [Thing.PhasicHomogenizer], [Thing.RadianceCleaver], [Thing.LaserShearer], [Thing.PulsationBracer],
      [Thing.BosonAstrolabe],
    ],
    aliases: ["5 Star Weapon", "5-star weapon"],
  },
  // a limited banner's 5★ weapon, made for its Resonator
  {
    thing: Thing.SignatureFiveStarWeapon,
    members: [
      [Thing.Stringmaster], [Thing.VerdantSummit], [Thing.AgesOfHarvest], [Thing.StellarSymphony], [Thing.RedSpring],
      [Thing.BlazingBrilliance], [Thing.TheLastDance], [Thing.RimeDrapedSprouts], [Thing.VeritysHandle],
      [Thing.LetheanElegy], [Thing.DefiersThorn], [Thing.ThunderflareDominion], [Thing.MoongazersSigil],
      [Thing.LuminousHymn], [Thing.WhispersOfSirens], [Thing.BlazingJustice], [Thing.Tragicomedy],
      [Thing.UnflickeringValor], [Thing.WoodlandAria], [Thing.WildfireMark], [Thing.Kumokiri], [Thing.LuxAndUmbra],
      [Thing.EverbrightPolestar], [Thing.EmeraldSentence], [Thing.SpectrumBlaster], [Thing.StarfieldCalibrator],
      [Thing.SkullThrasher], [Thing.Frostburn], [Thing.AzureOath], [Thing.ForgedDwarfStar], [Thing.SpectralTrigger],
      [Thing.ThousandfoldDeliverance], [Thing.GlintOfClouds], [Thing.FreezeFrame], [Thing.SolswornCiphers],
      [Thing.FirstlightsHerald], [Thing.BloomingJadehaven], [Thing.UnspokenRue], [Thing.Lullaby],
      [Thing.NightmaresDesire], [Thing.BloodpactsPledge], [Thing.DaybreakersSpine],
    ],
  },
  // in the standard weapon Convene's 5★ pool
  {
    thing: Thing.StandardFiveStarWeapon,
    members: [
      [Thing.LustrousRazor], [Thing.EmeraldOfGenesis], [Thing.StaticMist], [Thing.AbyssSurges], [Thing.CosmicRipples],
      [Thing.PhasicHomogenizer], [Thing.RadianceCleaver], [Thing.LaserShearer], [Thing.PulsationBracer],
      [Thing.BosonAstrolabe],
    ],
  },
];
