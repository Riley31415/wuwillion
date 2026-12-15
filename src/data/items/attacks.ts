import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const ATTACKS: Entry[] = [
  // the Normal Attack tab's title for each (nanoka 4.0.3, all in the 3.8 text), and its named Basic and Mid-air
  // Attacks as their own answers; the One in a Wuwillion is the starter Rover's again
  {
    thing: Thing.WoolyAttack,
    base: Rarity.Common,
    aliases: ["Wooly Strike"],
  },
  { thing: Thing.POWPOW, base: Rarity.Common },
  { thing: Thing.Tuneslayer, base: Rarity.Common },
  { thing: Thing.WindCutter, base: Rarity.Common },
  { thing: Thing.LoneLance, base: Rarity.Common },
  { thing: Thing.SlashOfBreakingDawn, base: Rarity.Common },

  {
    thing: Thing.OriginCalculus,
    base: Rarity.Common,
  },
  {
    thing: Thing.Burgeoning,
    base: Rarity.Common,
  },
  {
    thing: Thing.BlazingEnlightment,
    base: Rarity.Common, aliases: ["Blazing Enlightenment"] },
  {
    thing: Thing.Deterrence,
    base: Rarity.Rare,
  },
  {
    thing: Thing.SilentExecution,
    base: Rarity.Common,
  },
  {
    thing: Thing.ZapstringsDance,
    base: Rarity.Common,
  },
  {
    thing: Thing.Cultivation,
    base: Rarity.Common,
  },
  {
    thing: Thing.MovementOfLifeAndDeath,
    base: Rarity.Common,
  },
  {
    thing: Thing.CaptainsRhapsody,
    base: Rarity.Rare,
  },
  { thing: Thing.MajesticFists, base: Rarity.Uncommon },

  { thing: Thing.SwordToCarveMyForms, base: Rarity.Rare },
  { thing: Thing.RoutineNegotiation, base: Rarity.Rare },
  { thing: Thing.HuntersPath, base: Rarity.Rare },
  { thing: Thing.MoonSteps, base: Rarity.Rare },
  { thing: Thing.ReignOfSilence, base: Rarity.Rare },
  { thing: Thing.LockedThread, base: Rarity.Rare },
  { thing: Thing.DimmingBrush, base: Rarity.Rare },
  { thing: Thing.OComeDivineLight, base: Rarity.Rare },
  { thing: Thing.Probe, base: Rarity.Rare },
  { thing: Thing.PeroEasy, base: Rarity.Rare },
  { thing: Thing.IllusionCollapse, base: Rarity.Rare },
  { thing: Thing.FrigidLight, base: Rarity.Rare },
  { thing: Thing.GnawingFangs, base: Rarity.Rare },
  { thing: Thing.FeatherAsBlade, base: Rarity.Rare },
  { thing: Thing.Execution, base: Rarity.Rare },

  { thing: Thing.QuadrupleTimeSteps, base: Rarity.Elusive },
  { thing: Thing.ImpromptuShow, base: Rarity.Elusive },
  { thing: Thing.InfinityCalibration, base: Rarity.Elusive },
  { thing: Thing.MixNMatch, base: Rarity.Elusive },
  { thing: Thing.FlamingStar, base: Rarity.Elusive },
  { thing: Thing.SlayersTrigger, base: Rarity.Elusive },
  { thing: Thing.GroundStateCalibration, base: Rarity.Elusive },
  { thing: Thing.DestinedPromise, base: Rarity.Elusive },
  { thing: Thing.ChromaDrift, base: Rarity.Elusive },
  { thing: Thing.Inkwash, base: Rarity.Elusive },
  { thing: Thing.OneTwoThree, base: Rarity.Elusive },
  { thing: Thing.DreamweaversBanquet, base: Rarity.Elusive },
  { thing: Thing.FlamingSakuraBladeArt, base: Rarity.Elusive },
  {
    thing: Thing.SuccorAndSmite,
    base: Rarity.Elusive,
  },
  { thing: Thing.DeathSnip, base: Rarity.Elusive },
  { thing: Thing.NecessaryMeasures, base: Rarity.Elusive },
  { thing: Thing.FeralRoars, base: Rarity.Elusive },
  {
    thing: Thing.BannerOfTriumph,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.AshfallBarrage,
    base: Rarity.Elusive,
  },
  { thing: Thing.Breakthrough, base: Rarity.Elusive },
  {
    thing: Thing.RiposteStrike,
    base: Rarity.Elusive,
    aliases: ["Riposte Strike: Crumble"],
  },
  { thing: Thing.ThreadShredding, base: Rarity.Elusive },
  { thing: Thing.SparkCollision, base: Rarity.Elusive },

  { thing: Thing.HalfTruths, base: Rarity.Elusive },
  { thing: Thing.ConcealedEdge, base: Rarity.Elusive },
  {
    thing: Thing.Fengyiquan,
    base: Rarity.Elusive,
  },
  { thing: Thing.SuchIsLight, base: Rarity.Elusive },
  { thing: Thing.FurledCanopy, base: Rarity.Elusive },
  {
    thing: Thing.HexagramCallsLightningFalls,
    base: Rarity.Elusive,
  },
  { thing: Thing.StringsToSteel, base: Rarity.Elusive },
  { thing: Thing.EdgeOfLifeAndDeath, base: Rarity.Elusive },
  { thing: Thing.UnraveledSpring, base: Rarity.Elusive },
  { thing: Thing.FrostyPunches, base: Rarity.Elusive },
  { thing: Thing.NavigationSupport, base: Rarity.Elusive },
  { thing: Thing.Snapshot, base: Rarity.Elusive },
  { thing: Thing.MendAndCleanse, base: Rarity.Elusive },
  { thing: Thing.ManifoldBloom, base: Rarity.Elusive },
  {
    thing: Thing.Leihuangquan,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.CustomaryGreetings,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.Firestrike,
    base: Rarity.Elusive,
  },
  { thing: Thing.Starfall, base: Rarity.Elusive },
  { thing: Thing.RendingLunge, base: Rarity.Elusive },
  { thing: Thing.ThreadWithdrawn, base: Rarity.Elusive },
  { thing: Thing.Elucidated, base: Rarity.Elusive },
  { thing: Thing.DrinkSoul, base: Rarity.Elusive },
  { thing: Thing.DevilsBane, base: Rarity.Elusive },
  {
    thing: Thing.UnfurledCanopy,
    base: Rarity.Elusive,
    aliases: ["Whirling Thunder"],
  },
  {
    thing: Thing.PillarsAligned,
    base: Rarity.Elusive,
    aliases: ["Illumining Form: Pillars Aligned"],
  },
  {
    thing: Thing.ReignAtEase,
    base: Rarity.Elusive,
  },

  {
    thing: Thing.VibrationManifestation,
    base: Rarity.Wuwillion,
  },
  {
    thing: Thing.ScarletCoda,
    base: Rarity.Common,
  },
];
