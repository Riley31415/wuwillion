import type { Answer } from "../answer.js";
import { Action } from "./actions.js";
import { ActionType } from "./action-types.js";
import { Rarity } from "../tiers.js";
import { Resonator } from "./resonators.js";
import { MotionValue } from "./motion-values.js";

export const LIBERATIONS: Answer[] = [
  // released resonators only (no beta): names off nanoka 4.0.3, aliases off phrololab's kits
  {
    name: Action.DeadeningAbyss,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.RoverHavoc], [MotionValue.Over500]],
  },
  {
    name: Action.EchoingOrchestra,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.RoverSpectro], [MotionValue.Over500]],
  },
  {
    name: Action.OmegaStorm,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.RoverAero], [MotionValue.Over500, Rarity.Rare]],
  },
  {
    name: Action.UltimateTactics,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.RoverElectro], [MotionValue.Over500]],
  },
  { name: Action.CosmosRave, base: Rarity.Common, tags: [[ActionType.ResonanceLiberation], [Resonator.Encore]] },
  {
    name: Action.PurgeOfLight,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Jinhsi], [MotionValue.Over500]],
  },
  { name: Action.EndLoop, base: Rarity.Common, tags: [[ActionType.ResonanceLiberation], [Resonator.Shorekeeper]] },
  {
    name: Action.FervorEfflorescent,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Camellya], [MotionValue.Over500]],
  },
  {
    name: Action.EmeraldStormPrelude,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Jiyan]],
    aliases: ["Emerald Storm"],
  },
  {
    name: Action.RadianceOfFealty,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Changli], [MotionValue.Over500]],
  },

  {
    name: Action.EraOfNewWave,
    base: Rarity.Common,
    tags: [
      [ActionType.ResonanceLiberation], [Resonator.Carlotta, Rarity.Uncommon],
      [MotionValue.Over500, Rarity.Legendary, "with buff +80% DMG Multiplier"],
    ],
  },
  { name: Action.DeathKnell, base: Rarity.Rare, tags: [[ActionType.ResonanceLiberation], [Resonator.Carlotta]] },
  {
    name: Action.ThunderingWrath,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Yinlin, Rarity.Uncommon], [MotionValue.Over500]],
  },
  {
    name: Action.ArborealFlourish,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Verina, Rarity.Uncommon]],
  },
  {
    name: Action.WaltzOfForsakenDepths,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Phrolova, Rarity.Uncommon]],
  },
  { name: Action.CurtainCall, base: Rarity.Legendary, tags: [[ActionType.ResonanceLiberation], [Resonator.Phrolova]] },
  {
    name: Action.AKnightsHeartfeltPrayers,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Cartethyia, Rarity.Uncommon]],
  },
  {
    name: Action.BladeOfHowlingSquall,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Cartethyia, Rarity.Uncommon]],
  },
  {
    name: Action.BetweenDawnAndDusk,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Zani, Rarity.Uncommon]],
  },
  { name: Action.Rekindle, base: Rarity.Rare, tags: [[ActionType.ResonanceLiberation], [Resonator.Zani]] },
  {
    name: Action.SunwardConquest,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Augusta, Rarity.Uncommon]],
  },
  {
    name: Action.BeneathLunarTides,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Iuno, Rarity.Uncommon], [MotionValue.Over500]],
  },
  {
    name: Action.MomentOfNihility,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Chisa, Rarity.Uncommon], [MotionValue.Over500]],
  },
  {
    name: Action.StriveLionsVigor,
    base: Rarity.Uncommon,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Lingyang]],
  },
  {
    name: Action.Netrunner,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Lucy, Rarity.Uncommon]],
  },

  { name: Action.LivingCanvas, base: Rarity.Rare, tags: [[ActionType.ResonanceLiberation], [Resonator.Zhezhi]] },
  { name: Action.DawnOfEnlightenment, base: Rarity.Rare, tags: [[ActionType.ResonanceLiberation], [Resonator.Phoebe]] },
  {
    name: Action.CogitationModel,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceLiberation], [Resonator.XiangliYao], [MotionValue.Over500, Rarity.Common]],
  },
  {
    name: Action.CommediaImprovviso,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Roccia], [MotionValue.Over500]],
    aliases: ["Commedia Improvviso"],
  },
  {
    name: Action.SingersTripleCadenza,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Ciaccona]],
  },
  { name: Action.BeneathTheSea, base: Rarity.Rare, tags: [[ActionType.ResonanceLiberation], [Resonator.Cantarella]] },
  {
    name: Action.GlacialGaze,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Sanhua], [MotionValue.Over500, Rarity.Common]],
  },
  {
    name: Action.PhantomEtching,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Calcharo], [MotionValue.Over500]],
  },
  { name: Action.ViolentFinale, base: Rarity.Rare, tags: [[ActionType.ResonanceLiberation], [Resonator.Mortefi]] },
  {
    name: Action.TowardsTheDaybreak,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Aemeath]],
    aliases: ["Heavenfall Edict"],
  },
  { name: Action.PartyTilDawn, base: Rarity.Rare, tags: [[ActionType.ResonanceLiberation], [Resonator.Rebecca]] },

  {
    name: Action.FireKissedGlory,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Lupa], [MotionValue.Over500, Rarity.Rare]],
  },
  {
    name: Action.ToTheHorizon,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Brant], [MotionValue.Over500, Rarity.Rare]],
  },
  {
    name: Action.HellfireAbsolution,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Galbrena], [MotionValue.Over500, Rarity.Rare]],
  },
  {
    name: Action.CrimsonBloom,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Danjin], [MotionValue.Over500, Rarity.Rare]],
  },
  {
    name: Action.CriticalProtocol,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Mornye], [MotionValue.Over500, Rarity.Rare]],
  },
  { name: Action.WindSpirals, base: Rarity.Legendary, tags: [[ActionType.ResonanceLiberation], [Resonator.Yangyang]] },
  { name: Action.MomentaryUnion, base: Rarity.Legendary, tags: [[ActionType.ResonanceLiberation], [Resonator.Baizhi]] },
  {
    name: Action.PrismaticOverblast,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Lynae], [MotionValue.Over500, Rarity.Rare]],
  },
  {
    name: Action.SunderingStrike,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Qiuyuan], [MotionValue.Over500, Rarity.Rare]],
  },
  {
    name: Action.WhereTrustLeadsMe,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Sigrika], [MotionValue.Over500, Rarity.Rare]],
    aliases: ["Where Trust Leads Me"],
  },
  {
    name: Action.FinalAct,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Denia], [MotionValue.Over500, Rarity.Rare]],
  },
  { name: Action.Foreclaiming, base: Rarity.Legendary, tags: [[ActionType.ResonanceLiberation], [Resonator.Hiyuki]] },
  {
    name: Action.ForeclaimingInwardVision,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Hiyuki]],
    aliases: ["Inward Vision"],
  },
  {
    name: Action.HushOfAThousandVoices,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.YangyangXuanling], [MotionValue.Over500, Rarity.Rare]],
  },
  { name: Action.BlazingFlames, base: Rarity.Legendary, tags: [[ActionType.ResonanceLiberation], [Resonator.Chixia]] },

  { name: Action.FlowerInTheMist, base: Rarity.Legendary, tags: [[ActionType.ResonanceLiberation], [Resonator.Aalto]] },
  { name: Action.Unmovable, base: Rarity.Legendary, tags: [[ActionType.ResonanceLiberation], [Resonator.Taoqi]] },
  {
    name: Action.PurificationForceField,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation, Rarity.Uncommon], [Resonator.Jianxin], [MotionValue.Over500]],
  },
  {
    name: Action.RewrittenInWintersMargins,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.LuukHerssen], [MotionValue.Over500, Rarity.Rare]],
  },
  {
    name: Action.UmbralCanopyMiasmaLock,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Suoming], [MotionValue.Over500, Rarity.Rare]],
    aliases: ["Miasma Lock"],
  },
  {
    name: Action.FlashingThunderSpell,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Buling]],
  },
  {
    name: Action.FlashingThunderSpellHarmony,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Buling]],
    aliases: ["Flashing Thunder Spell - Harmony"],
  },
  {
    name: Action.BillowsBeneathHeaven,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Qingxiao], [MotionValue.Over500, Rarity.Rare]],
  },
  {
    name: Action.BurialOfThousandSouls,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Jingran], [MotionValue.Over500, Rarity.Rare]],
  },
  {
    name: Action.SongOfThoroughfare,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Suisui]],
  },
  { name: Action.FortunesFavor, base: Rarity.Legendary, tags: [[ActionType.ResonanceLiberation], [Resonator.Youhu]] },
  { name: Action.SqueakieExpress, base: Rarity.Legendary, tags: [[ActionType.ResonanceLiberation], [Resonator.Lumi]] },
  { name: Action.ClearAsDay, base: Rarity.Legendary, tags: [[ActionType.ResonanceLiberation], [Resonator.Lucilla]] },
  {
    name: Action.IntoTheDreamCradle,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Lily]],
  },
  {
    name: Action.NexusAlight,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [Resonator.Hsin]],
    aliases: ["Formshift"],
  },

  { name: Action.BlazingMight, base: Rarity.Wuwillion, tags: [[ActionType.ResonanceLiberation], [Resonator.Yuanwu]] },
  // the 500% Motion Value finishers of a Liberation, its own answers
  {
    name: Action.FatalFinale,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [MotionValue.Over500], [Resonator.Carlotta]],
  },
  {
    name: Action.EmeraldStormFinale,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [MotionValue.Over500], [Resonator.Jiyan]],
  },
  {
    name: Action.TheLastStand,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [MotionValue.Over500], [Resonator.Zani, Rarity.Uncommon]],
  },
  {
    name: Action.SublimeIsTheSun,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [MotionValue.Over500], [Resonator.Augusta, Rarity.Uncommon]],
  },
  {
    name: Action.SwordOfEternalOath,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [MotionValue.Over500], [Resonator.Augusta, Rarity.Uncommon]],
  },
  {
    name: Action.HeavenfallEdictFinale,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [MotionValue.Over500], [Resonator.Aemeath, Rarity.Uncommon]],
  },
  {
    name: Action.HeavenfallEdictOverdrive,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [MotionValue.Over500], [Resonator.Aemeath, Rarity.Uncommon]],
  },
  {
    name: Action.PillarsAcrossHeaven,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceLiberation], [MotionValue.Over500], [Resonator.Hsin, Rarity.Uncommon]],
  },
  {
    name: Action.ForeclaimingBladeLiberation,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceLiberation], [MotionValue.Over500], [Resonator.Hiyuki]],
    aliases: ["Blade Liberation"],
  },
  {
    name: Action.OldNetDeepDiveOverride,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceLiberation], [MotionValue.Over500], [Resonator.Lucy]],
  },
  {
    name: Action.NetrunnerOverride,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceLiberation], [MotionValue.Over500], [Resonator.Lucy]],
  },
  {
    name: Action.SpoofingProgramCrippleMovement,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [MotionValue.Over500], [Resonator.Lucy]],
    aliases: ["Cripple Movement", "Spoofing Program"],
  },
  {
    name: Action.BOOMFireworks,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [MotionValue.Over500], [Resonator.Rebecca]],
    aliases: ["BOOM Fireworks", "Boom! Fireworks!"],
  },
  {
    name: Action.LettingItGo,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceLiberation], [MotionValue.Over500, Rarity.Rare], [Resonator.Lucilla, Rarity.Rare]],
  },
  {
    name: Action.CosmosFrolicking,
    base: Rarity.Common,
    tags: [
      [ActionType.ResonanceLiberation], [MotionValue.Over500, Rarity.Legendary], [Resonator.Encore, Rarity.Legendary],
    ],
    aliases: ["Frolicking"],
  },
];
