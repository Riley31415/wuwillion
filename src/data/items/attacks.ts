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

  { thing: Thing.QuadrupleTimeSteps, base: Rarity.Legendary },
  { thing: Thing.ImpromptuShow, base: Rarity.Legendary },
  { thing: Thing.InfinityCalibration, base: Rarity.Legendary },
  { thing: Thing.MixNMatch, base: Rarity.Legendary },
  { thing: Thing.FlamingStar, base: Rarity.Legendary },
  { thing: Thing.SlayersTrigger, base: Rarity.Legendary },
  { thing: Thing.GroundStateCalibration, base: Rarity.Legendary },
  { thing: Thing.DestinedPromise, base: Rarity.Legendary },
  { thing: Thing.ChromaDrift, base: Rarity.Legendary },
  { thing: Thing.Inkwash, base: Rarity.Legendary },
  { thing: Thing.OneTwoThree, base: Rarity.Legendary },
  { thing: Thing.DreamweaversBanquet, base: Rarity.Legendary },
  { thing: Thing.FlamingSakuraBladeArt, base: Rarity.Legendary },
  {
    thing: Thing.SuccorAndSmite,
    base: Rarity.Legendary,
  },
  { thing: Thing.DeathSnip, base: Rarity.Legendary },
  { thing: Thing.NecessaryMeasures, base: Rarity.Legendary },
  { thing: Thing.FeralRoars, base: Rarity.Legendary },
  {
    thing: Thing.BannerOfTriumph,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.AshfallBarrage,
    base: Rarity.Legendary,
  },
  { thing: Thing.Breakthrough, base: Rarity.Legendary },
  {
    thing: Thing.RiposteStrike,
    base: Rarity.Legendary,
    aliases: ["Riposte Strike: Crumble"],
  },
  { thing: Thing.ThreadShredding, base: Rarity.Legendary },
  { thing: Thing.SparkCollision, base: Rarity.Legendary },

  { thing: Thing.HalfTruths, base: Rarity.Legendary },
  { thing: Thing.ConcealedEdge, base: Rarity.Legendary },
  {
    thing: Thing.Fengyiquan,
    base: Rarity.Legendary,
  },
  { thing: Thing.SuchIsLight, base: Rarity.Legendary },
  { thing: Thing.FurledCanopy, base: Rarity.Legendary },
  {
    thing: Thing.HexagramCallsLightningFalls,
    base: Rarity.Legendary,
  },
  { thing: Thing.StringsToSteel, base: Rarity.Legendary },
  { thing: Thing.EdgeOfLifeAndDeath, base: Rarity.Legendary },
  { thing: Thing.UnraveledSpring, base: Rarity.Legendary },
  { thing: Thing.FrostyPunches, base: Rarity.Legendary },
  { thing: Thing.NavigationSupport, base: Rarity.Legendary },
  { thing: Thing.Snapshot, base: Rarity.Legendary },
  { thing: Thing.MendAndCleanse, base: Rarity.Legendary },
  { thing: Thing.ManifoldBloom, base: Rarity.Legendary },
  {
    thing: Thing.Leihuangquan,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.CustomaryGreetings,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.Firestrike,
    base: Rarity.Legendary,
  },
  { thing: Thing.Starfall, base: Rarity.Legendary },
  { thing: Thing.RendingLunge, base: Rarity.Legendary },
  { thing: Thing.ThreadWithdrawn, base: Rarity.Legendary },
  { thing: Thing.Elucidated, base: Rarity.Legendary },
  { thing: Thing.DrinkSoul, base: Rarity.Legendary },
  { thing: Thing.DevilsBane, base: Rarity.Legendary },
  {
    thing: Thing.UnfurledCanopy,
    base: Rarity.Legendary,
    aliases: ["Whirling Thunder"],
  },
  {
    thing: Thing.PillarsAligned,
    base: Rarity.Legendary,
    aliases: ["Illumining Form: Pillars Aligned"],
  },
  {
    thing: Thing.ReignAtEase,
    base: Rarity.Legendary,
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
