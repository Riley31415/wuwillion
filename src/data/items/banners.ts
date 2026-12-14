import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// every Convene's title through 3.8 (the fandom wiki's Convene/List): featured, Reverbs, standard and new players',
// the weapon ones as one; a rerun keeps its title, so a banner lists each version it ran in
export const BANNERS: Entry[] = [
  {
    thing: Thing.PrevailTheLastingNight,
    base: Rarity.Legendary,
    members: [[Thing.Jiyan]],
  },
  {
    thing: Thing.WhenThunderPours,
    base: Rarity.Legendary,
    members: [[Thing.Yinlin]],
  },
  {
    thing: Thing.ThawbornRenewal,
    base: Rarity.Legendary,
    members: [[Thing.Jinhsi]],
  },
  {
    thing: Thing.VermillionsPloy,
    base: Rarity.Legendary,
    members: [[Thing.Changli]],
  },
  {
    thing: Thing.CelestialRevelation,
    base: Rarity.Legendary,
    members: [[Thing.XiangliYao]],
  },
  {
    thing: Thing.ChromaticProse,
    base: Rarity.Legendary,
    members: [[Thing.Zhezhi]],
  },
  {
    thing: Thing.TillTheSeaTurnsClear,
    base: Rarity.Legendary,
    members: [[Thing.Shorekeeper]],
  },
  { thing: Thing.EndOfLostTrail, base: Rarity.Legendary, members: [[Thing.Camellya]] },
  {
    thing: Thing.StageInTheBox,
    base: Rarity.Legendary,
    members: [[Thing.Roccia]],
  },
  {
    thing: Thing.WhenSilenceTolls,
    base: Rarity.Legendary,
    members: [[Thing.Carlotta]],
  },
  {
    thing: Thing.BlazeAcrossTheDeep,
    base: Rarity.Legendary,
    members: [[Thing.Brant]],
  },
  {
    thing: Thing.WithHushedWhispers,
    base: Rarity.Legendary,
    members: [[Thing.Phoebe]],
  },
  {
    thing: Thing.NeptunesLullaby,
    base: Rarity.Legendary,
    members: [[Thing.Cantarella]],
  },
  {
    thing: Thing.ThroughVersesAndRhythms,
    base: Rarity.Legendary,
    members: [[Thing.Ciaccona]],
  },
  {
    thing: Thing.BetweenLightAndShadow,
    base: Rarity.Legendary,
    members: [[Thing.Zani]],
  },
  {
    thing: Thing.RoarOfTriumph,
    base: Rarity.Legendary,
    members: [[Thing.Lupa]],
  },
  {
    thing: Thing.DanceInTheStormsWake,
    base: Rarity.Legendary,
    members: [[Thing.Cartethyia]],
  },
  {
    thing: Thing.RequiemWithoutEnd,
    base: Rarity.Legendary,
    members: [[Thing.Phrolova]],
  },
  {
    thing: Thing.EternalRadianceOnTheCrown,
    base: Rarity.Legendary,
    members: [[Thing.Augusta]],
  },
  {
    thing: Thing.AcrossTimesWaxesAndWanes,
    base: Rarity.Legendary,
    members: [[Thing.Iuno]],
  },
  { thing: Thing.FromAshes, base: Rarity.Legendary, members: [[Thing.Galbrena]] },
  {
    thing: Thing.WandererKnowsNoFarAndNear,
    base: Rarity.Uncommon,
    members: [[Thing.Qiuyuan]],
  },
  {
    thing: Thing.HorizonOfDawnbreak,
    base: Rarity.Legendary,
    members: [[Thing.Chisa]],
  },
  {
    thing: Thing.UndefinedSpectrum,
    base: Rarity.Legendary,
    members: [[Thing.Lynae]],
  },
  {
    thing: Thing.DistantMayTheStarlightsBe,
    base: Rarity.Legendary,
    members: [[Thing.Mornye]],
  },
  {
    thing: Thing.TakeFlightInSpring,
    base: Rarity.Legendary,
    members: [[Thing.Aemeath]],
  },
  {
    thing: Thing.WhenWinterThaws,
    base: Rarity.Legendary,
    members: [[Thing.LuukHerssen]],
  },
  {
    thing: Thing.WhenTheRunesGlitter,
    base: Rarity.Uncommon,
    members: [[Thing.Sigrika]],
  },
  {
    thing: Thing.FalsePromiseForTomorrow,
    base: Rarity.Legendary,
    members: [[Thing.Denia]],
  },
  {
    thing: Thing.ThousandFuturesMirroredInSnow,
    base: Rarity.Uncommon,
    members: [[Thing.Hiyuki]],
  },
  { thing: Thing.DreamingUponTheMoon, base: Rarity.Legendary, members: [[Thing.Lucy]] },
  { thing: Thing.RekindledEmbersOfRage, base: Rarity.Legendary, members: [[Thing.Rebecca]] },
  {
    thing: Thing.TomorrowInTheFrame,
    base: Rarity.Legendary,
    members: [[Thing.Lucilla]],
  },
  {
    thing: Thing.BlessingsFromDewyWinds,
    base: Rarity.Uncommon,
    members: [[Thing.Suisui]],
  },
  {
    thing: Thing.VoicesOnAzureFeathers,
    base: Rarity.Uncommon,
    members: [[Thing.YangyangXuanling]],
  },
  { thing: Thing.WhereSantuBeckons, base: Rarity.Legendary, members: [[Thing.Jingran]] },
  { thing: Thing.WindOfTranscendence, base: Rarity.Legendary, members: [[Thing.Qingxiao]] },
  { thing: Thing.AsFullAsTonightForever, base: Rarity.Legendary, members: [[Thing.Hsin]] },
  { thing: Thing.NineDeathsOneUnbentHeart, base: Rarity.Legendary, members: [[Thing.Suoming]] },
  { thing: Thing.BloomOfYesterdaysDreamsoil, base: Rarity.Uncommon, members: [[Thing.Lily]] },
  // 4.0's first half (Kuro's Version Preview, Dec 11)
  { thing: Thing.NightDrownedInCrimson, base: Rarity.Uncommon, members: [[Thing.Anna]] },
  // every featured weapon's Convene, one answer: its title less the weapon
  {
    thing: Thing.AbsolutePulsation,
    base: Rarity.Uncommon,
    note: "featured weapons",
    members: [
      [Thing.Stringmaster], [Thing.VerdantSummit], [Thing.AgesOfHarvest], [Thing.StellarSymphony],
      [Thing.RedSpring], [Thing.BlazingBrilliance], [Thing.TheLastDance], [Thing.RimeDrapedSprouts],
      [Thing.VeritysHandle], [Thing.LetheanElegy], [Thing.DefiersThorn], [Thing.ThunderflareDominion],
      [Thing.MoongazersSigil], [Thing.LuminousHymn], [Thing.WhispersOfSirens], [Thing.BlazingJustice],
      [Thing.Tragicomedy], [Thing.UnflickeringValor], [Thing.WoodlandAria], [Thing.WildfireMark],
      [Thing.Kumokiri], [Thing.LuxAndUmbra], [Thing.EverbrightPolestar], [Thing.EmeraldSentence],
      [Thing.SpectrumBlaster], [Thing.StarfieldCalibrator], [Thing.SkullThrasher], [Thing.Frostburn],
      [Thing.AzureOath], [Thing.ForgedDwarfStar], [Thing.SpectralTrigger], [Thing.ThousandfoldDeliverance],
      [Thing.GlintOfClouds], [Thing.FreezeFrame], [Thing.SolswornCiphers], [Thing.FirstlightsHerald],
      [Thing.BloomingJadehaven], [Thing.UnspokenRue], [Thing.Lullaby], [Thing.BloodpactsPledge],
      [Thing.DaybreakersSpine], [Thing.NightmaresDesire],
    ],
  },
  {
    thing: Thing.StarpathReverbs,
    base: Rarity.Common,
    members: [
      [Thing.Jiyan], [Thing.Yinlin], [Thing.Jinhsi], [Thing.Changli], [Thing.Zhezhi], [Thing.XiangliYao],
    ],
  },
  {
    thing: Thing.TideforgeReverbs,
    base: Rarity.Common,
    members: [
      [Thing.VerdantSummit], [Thing.Stringmaster], [Thing.AgesOfHarvest], [Thing.BlazingBrilliance],
      [Thing.RimeDrapedSprouts], [Thing.VeritysHandle],
    ],
  },
  {
    thing: Thing.StarpathReverbsII,
    base: Rarity.Common,
    members: [[Thing.Camellya], [Thing.Roccia], [Thing.Phoebe], [Thing.Brant]],
    aliases: ["Reverb"],
  },
  {
    thing: Thing.TideforgeReverbsII,
    base: Rarity.Common,
    members: [[Thing.RedSpring], [Thing.Tragicomedy], [Thing.LuminousHymn], [Thing.UnflickeringValor]],
  },
  // the New Voyage Convenes, for accounts made since 2.4 (30 days from Union Level 5): a pick of the 1.0-1.4 limited
  // 5★ (the 2.4 notice), swapped in the 3.5 rework for 2.x ones (u7buy's list; the 3.5 notice names none)
  {
    thing: Thing.NewVoyageCompanionsI,
    base: Rarity.Rare,
    note: "new players",
    members: [
      [Thing.Jiyan], [Thing.Yinlin], [Thing.Jinhsi], [Thing.Changli], [Thing.Zhezhi], [Thing.XiangliYao],
      [Thing.Shorekeeper], [Thing.Camellya],
    ],
    aliases: ["New Voyage Companions", "New Voyage Resonator Convene", "New Voyage Convene"],
  },
  {
    thing: Thing.NewVoyageCompanionsII,
    base: Rarity.Rare,
    note: "new players",
    members: [
      [Thing.Cartethyia], [Thing.Phrolova], [Thing.Augusta], [Thing.Zani], [Thing.Phoebe], [Thing.Iuno],
      [Thing.Brant], [Thing.Ciaccona],
    ],
  },
  // a pick of 8 signatures: the first run's of 1.0 to 1.4, the second's of 2.x (the 3.8 gacha view table's pools)
  {
    thing: Thing.NewVoyageArmsI,
    base: Rarity.Rare,
    note: "new players",
    members: [
      [Thing.VerdantSummit], [Thing.Stringmaster], [Thing.AgesOfHarvest], [Thing.BlazingBrilliance],
      [Thing.RimeDrapedSprouts], [Thing.VeritysHandle], [Thing.StellarSymphony], [Thing.RedSpring],
    ],
    aliases: ["New Voyage Arms", "New Voyage Weapon Convene"],
  },
  {
    thing: Thing.NewVoyageArmsII,
    base: Rarity.Rare,
    note: "new players",
    members: [
      [Thing.DefiersThorn], [Thing.LetheanElegy], [Thing.ThunderflareDominion], [Thing.BlazingJustice],
      [Thing.LuminousHymn], [Thing.MoongazersSigil], [Thing.UnflickeringValor], [Thing.WoodlandAria],
    ],
  },
  {
    thing: Thing.TidalChorus,
    base: Rarity.Rare,
    note: "standard resonator banner",
    members: [[Thing.Calcharo], [Thing.Encore], [Thing.Jianxin], [Thing.Lingyang], [Thing.Verina]],
    aliases: ["Standard Resonator Convene", "Standard Convene"],
  },
  {
    thing: Thing.WinterBrumeBroadblade,
    base: Rarity.Legendary,
    note: "standard weapon banner",
    members: [[Thing.LustrousRazor]],
  },
  {
    thing: Thing.WinterBrumeGauntlets,
    base: Rarity.Legendary,
    note: "standard weapon banner",
    members: [[Thing.AbyssSurges]],
  },
  {
    thing: Thing.WinterBrumePistols,
    base: Rarity.Legendary,
    note: "standard weapon banner",
    members: [[Thing.StaticMist]],
  },
  {
    thing: Thing.WinterBrumeRectifier,
    base: Rarity.Legendary,
    note: "standard weapon banner",
    members: [[Thing.CosmicRipples]],
  },
  {
    thing: Thing.WinterBrumeSword,
    base: Rarity.Legendary,
    note: "standard weapon banner",
    members: [[Thing.EmeraldOfGenesis]],
  },
  {
    thing: Thing.SynthArmamentBroadblade,
    base: Rarity.Legendary,
    note: "standard weapon banner",
    members: [[Thing.RadianceCleaver]],
  },
  {
    thing: Thing.SynthArmamentGauntlets,
    base: Rarity.Legendary,
    note: "standard weapon banner",
    members: [[Thing.PulsationBracer]],
  },
  {
    thing: Thing.SynthArmamentPistols,
    base: Rarity.Legendary,
    note: "standard weapon banner",
    members: [[Thing.PhasicHomogenizer]],
  },
  {
    thing: Thing.SynthArmamentRectifier,
    base: Rarity.Legendary,
    note: "standard weapon banner",
    members: [[Thing.BosonAstrolabe]],
  },
  {
    thing: Thing.SynthArmamentSword,
    base: Rarity.Legendary,
    note: "standard weapon banner",
    members: [[Thing.LaserShearer]],
  },
  {
    thing: Thing.BeginnersChoiceConvene,
    base: Rarity.Common,
    note: "new players",
    members: [[Thing.Calcharo], [Thing.Encore], [Thing.Jianxin], [Thing.Lingyang], [Thing.Verina]],
    aliases: ["Beginner's Choice"],
  },
  {
    thing: Thing.CleansingReflections,
    base: Rarity.Legendary,
    note: "newbie",
    members: [[Thing.Jianxin]],
  },
  { thing: Thing.FrostyGusto, base: Rarity.Legendary, note: "newbie", members: [[Thing.Lingyang]] },
  { thing: Thing.NatureCalling, base: Rarity.Legendary, note: "newbie", members: [[Thing.Verina]] },
  { thing: Thing.PhantomHunters, base: Rarity.Legendary, note: "newbie", members: [[Thing.Calcharo]] },
  {
    thing: Thing.UtteranceOfMarvels, base: Rarity.Rare, note: "50 pity, 20% discount",
    members: [[Thing.Calcharo], [Thing.Encore], [Thing.Jianxin], [Thing.Lingyang], [Thing.Verina]],
  },
  {
    thing: Thing.WoolyCountingGame,
    base: Rarity.Wuwillion,
    note: "newbie",
    members: [[Thing.Encore]],
  },
];
