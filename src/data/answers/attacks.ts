import type { Answer } from "../answer.js";
import { Action } from "./actions.js";
import { ActionType } from "./action-types.js";
import { Rarity } from "../tiers.js";
import { Resonator } from "./resonators.js";
import { MotionValue } from "./motion-values.js";

export const ATTACKS: Answer[] = [
  // the Normal Attack tab's title for each (nanoka 4.0.3, all in the 3.8 text), and its named Basic and Mid-air
  // Attacks as their own answers; the One in a Wuwillion is the starter Rover's again
  {
    name: Action.WoolyAttack,
    base: Rarity.Common,
    tags: [[ActionType.BasicAttack], [Resonator.Encore]],
    aliases: ["Wooly Strike"],
  },
  { name: Action.POWPOW, base: Rarity.Common, tags: [[ActionType.BasicAttack], [Resonator.Chixia]] },
  { name: Action.Tuneslayer, base: Rarity.Common, tags: [[ActionType.BasicAttack], [Resonator.RoverHavoc]] },
  { name: Action.WindCutter, base: Rarity.Common, tags: [[ActionType.BasicAttack], [Resonator.RoverAero]] },
  { name: Action.LoneLance, base: Rarity.Common, tags: [[ActionType.BasicAttack], [Resonator.Jiyan]] },
  { name: Action.SlashOfBreakingDawn, base: Rarity.Common, tags: [[ActionType.BasicAttack], [Resonator.Jinhsi]] },

  {
    name: Action.OriginCalculus,
    base: Rarity.Common,
    tags: [[ActionType.BasicAttack], [Resonator.Shorekeeper, Rarity.Uncommon]],
  },
  {
    name: Action.Burgeoning,
    base: Rarity.Common,
    tags: [
      [ActionType.BasicAttack], [Resonator.Camellya, Rarity.Uncommon],
      [MotionValue.Over500, Rarity.Legendary, "with buff Sweet Dream"],
    ],
  },
  {
    name: Action.BlazingEnlightment,
    base: Rarity.Common,
    tags: [[ActionType.BasicAttack], [Resonator.Changli, Rarity.Uncommon]],
  },
  {
    name: Action.Deterrence,
    base: Rarity.Rare,
    tags: [[ActionType.BasicAttack], [Resonator.RoverElectro, Rarity.Uncommon]],
  },
  {
    name: Action.SilentExecution,
    base: Rarity.Common,
    tags: [[ActionType.BasicAttack], [Resonator.Carlotta, Rarity.Uncommon]],
  },
  {
    name: Action.ZapstringsDance,
    base: Rarity.Common,
    tags: [[ActionType.BasicAttack], [Resonator.Yinlin, Rarity.Uncommon]],
  },
  {
    name: Action.Cultivation,
    base: Rarity.Common,
    tags: [[ActionType.BasicAttack], [Resonator.Verina, Rarity.Uncommon]],
  },
  {
    name: Action.MovementOfLifeAndDeath,
    base: Rarity.Common,
    tags: [[ActionType.BasicAttack], [Resonator.Phrolova, Rarity.Uncommon]],
  },
  {
    name: Action.CaptainsRhapsody,
    base: Rarity.Rare,
    tags: [[ActionType.BasicAttack], [Resonator.Brant, Rarity.Uncommon]],
  },
  { name: Action.MajesticFists, base: Rarity.Uncommon, tags: [[ActionType.BasicAttack], [Resonator.Lingyang]] },

  { name: Action.SwordToCarveMyForms, base: Rarity.Rare, tags: [[ActionType.BasicAttack], [Resonator.Cartethyia]] },
  { name: Action.RoutineNegotiation, base: Rarity.Rare, tags: [[ActionType.BasicAttack], [Resonator.Zani]] },
  { name: Action.HuntersPath, base: Rarity.Rare, tags: [[ActionType.BasicAttack], [Resonator.Augusta]] },
  { name: Action.MoonSteps, base: Rarity.Rare, tags: [[ActionType.BasicAttack], [Resonator.Iuno]] },
  { name: Action.ReignOfSilence, base: Rarity.Rare, tags: [[ActionType.BasicAttack], [Resonator.Chisa]] },
  { name: Action.LockedThread, base: Rarity.Rare, tags: [[ActionType.BasicAttack], [Resonator.Lucy]] },
  { name: Action.DimmingBrush, base: Rarity.Rare, tags: [[ActionType.BasicAttack], [Resonator.Zhezhi]] },
  { name: Action.OComeDivineLight, base: Rarity.Rare, tags: [[ActionType.BasicAttack], [Resonator.Phoebe]] },
  { name: Action.Probe, base: Rarity.Rare, tags: [[ActionType.BasicAttack], [Resonator.XiangliYao]] },
  { name: Action.PeroEasy, base: Rarity.Rare, tags: [[ActionType.BasicAttack], [Resonator.Roccia]] },
  { name: Action.IllusionCollapse, base: Rarity.Rare, tags: [[ActionType.BasicAttack], [Resonator.Cantarella]] },
  { name: Action.FrigidLight, base: Rarity.Rare, tags: [[ActionType.BasicAttack], [Resonator.Sanhua]] },
  { name: Action.GnawingFangs, base: Rarity.Rare, tags: [[ActionType.BasicAttack], [Resonator.Calcharo]] },
  { name: Action.FeatherAsBlade, base: Rarity.Rare, tags: [[ActionType.BasicAttack], [Resonator.Yangyang]] },
  { name: Action.Execution, base: Rarity.Rare, tags: [[ActionType.BasicAttack], [Resonator.Danjin]] },

  { name: Action.QuadrupleTimeSteps, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Ciaccona]] },
  { name: Action.ImpromptuShow, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Mortefi]] },
  { name: Action.InfinityCalibration, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Aemeath]] },
  { name: Action.MixNMatch, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Rebecca]] },
  { name: Action.FlamingStar, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Lupa]] },
  { name: Action.SlayersTrigger, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Galbrena]] },
  { name: Action.GroundStateCalibration, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Mornye]] },
  { name: Action.DestinedPromise, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Baizhi]] },
  { name: Action.ChromaDrift, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Lynae]] },
  { name: Action.Inkwash, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Qiuyuan]] },
  { name: Action.OneTwoThree, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Sigrika]] },
  { name: Action.DreamweaversBanquet, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Denia]] },
  { name: Action.FlamingSakuraBladeArt, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Hiyuki]] },
  {
    name: Action.SuccorAndSmite,
    base: Rarity.Legendary,
    tags: [[ActionType.BasicAttack], [Resonator.YangyangXuanling]],
  },
  { name: Action.DeathSnip, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Chisa]] },
  { name: Action.NecessaryMeasures, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Carlotta]] },
  { name: Action.FeralRoars, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Lingyang]] },
  {
    name: Action.BannerOfTriumph,
    base: Rarity.Legendary,
    tags: [[ActionType.BasicAttack], [Resonator.Jiyan], [ActionType.MidAirAttack]],
  },
  {
    name: Action.AshfallBarrage,
    base: Rarity.Legendary,
    tags: [[ActionType.BasicAttack], [Resonator.Galbrena], [ActionType.MidAirAttack]],
  },
  { name: Action.Breakthrough, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Zani]] },
  {
    name: Action.RiposteStrike,
    base: Rarity.Legendary,
    tags: [[ActionType.BasicAttack], [Resonator.RoverElectro]],
    aliases: ["Riposte Strike: Crumble"],
  },
  { name: Action.ThreadShredding, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Lucy]] },
  { name: Action.SparkCollision, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Lynae]] },

  { name: Action.HalfTruths, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Aalto]] },
  { name: Action.ConcealedEdge, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Taoqi]] },
  {
    name: Action.Fengyiquan,
    base: Rarity.Legendary,
    tags: [[ActionType.BasicAttack, Rarity.Uncommon], [Resonator.Jianxin]],
  },
  { name: Action.SuchIsLight, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.LuukHerssen]] },
  { name: Action.FurledCanopy, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Suoming]] },
  {
    name: Action.HexagramCallsLightningFalls,
    base: Rarity.Legendary,
    tags: [[ActionType.BasicAttack], [Resonator.Buling]],
  },
  { name: Action.StringsToSteel, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Qingxiao]] },
  { name: Action.EdgeOfLifeAndDeath, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Jingran]] },
  { name: Action.UnraveledSpring, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Suisui]] },
  { name: Action.FrostyPunches, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Youhu]] },
  { name: Action.NavigationSupport, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Lumi]] },
  { name: Action.Snapshot, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Lucilla]] },
  { name: Action.MendAndCleanse, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Lily]] },
  { name: Action.ManifoldBloom, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Hsin]] },
  {
    name: Action.Leihuangquan,
    base: Rarity.Legendary,
    tags: [[ActionType.BasicAttack, Rarity.Uncommon], [Resonator.Yuanwu]],
  },
  {
    name: Action.CustomaryGreetings,
    base: Rarity.Legendary,
    tags: [[ActionType.BasicAttack], [Resonator.Carlotta], [ActionType.MidAirAttack]],
  },
  {
    name: Action.Firestrike,
    base: Rarity.Legendary,
    tags: [[ActionType.BasicAttack], [Resonator.Lupa], [ActionType.MidAirAttack]],
  },
  { name: Action.Starfall, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Lupa]] },
  { name: Action.RendingLunge, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Chisa]] },
  { name: Action.ThreadWithdrawn, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Chisa]] },
  { name: Action.Elucidated, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Sigrika]] },
  { name: Action.DrinkSoul, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Jingran]] },
  { name: Action.DevilsBane, base: Rarity.Legendary, tags: [[ActionType.BasicAttack], [Resonator.Jingran]] },
  {
    name: Action.UnfurledCanopy,
    base: Rarity.Legendary,
    tags: [[ActionType.BasicAttack], [Resonator.Suoming]],
    aliases: ["Whirling Thunder"],
  },
  {
    name: Action.PillarsAligned,
    base: Rarity.Legendary,
    tags: [[ActionType.BasicAttack], [Resonator.Hsin], [MotionValue.Over500, Rarity.Rare]],
    aliases: ["Illumining Form: Pillars Aligned"],
  },
  {
    name: Action.ReignAtEase,
    base: Rarity.Legendary,
    tags: [[ActionType.BasicAttack], [Resonator.Hsin], [ActionType.MidAirAttack]],
  },

  {
    name: Action.VibrationManifestation,
    base: Rarity.Wuwillion,
    tags: [[ActionType.BasicAttack], [Resonator.RoverSpectro]],
  },
  {
    name: Action.ScarletCoda,
    base: Rarity.Common,
    tags: [[ActionType.BasicAttack], [MotionValue.Over500, Rarity.Rare], [Resonator.Phrolova, Rarity.Rare]],
  },
];
