import type { Answer } from "../answer.js";
import { Action } from "./actions.js";
import { ActionType } from "./action-types.js";
import { Rarity } from "../tiers.js";
import { Resonator } from "./resonators.js";
import { MotionValue } from "./motion-values.js";

export const SKILLS: Answer[] = [
  // the Resonance Skill tab's title for each resonator of LIBERATIONS (encore.moe's EN character data), its named
  // sub-skills as aliases; the One in a Wuwillion is the starter Rover's, used from the tutorial on, named by none
  {
    name: Action.Wingblade,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [Resonator.RoverHavoc], [MotionValue.Over500, Rarity.Rare]],
  },
  { name: Action.Thunderclap, base: Rarity.Common, tags: [[ActionType.ResonanceSkill], [Resonator.RoverElectro]] },
  {
    name: Action.FlamingWoolies,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [Resonator.Encore], [MotionValue.Over500, Rarity.Uncommon]],
    aliases: ["Energetic Welcome"],
  },
  { name: Action.ChaosTheory, base: Rarity.Common, tags: [[ActionType.ResonanceSkill], [Resonator.Shorekeeper]] },
  { name: Action.Windqueller, base: Rarity.Common, tags: [[ActionType.ResonanceSkill], [Resonator.Jiyan]] },
  {
    name: Action.TripartiteFlames,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [Resonator.Changli]],
    aliases: ["True Sight: Capture", "True Sight: Conquest", "True Sight: Charge"],
  },
  {
    name: Action.ArtOfViolence,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [Resonator.Carlotta]],
    aliases: ["Dispersion", "Chromatic Splendor"],
  },

  {
    name: Action.IllusionBreaker,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [Resonator.RoverAero, Rarity.Uncommon]],
    aliases: ["Awakening Gale", "Skyfall Severance"],
  },
  {
    name: Action.TrailingLightsOfEons,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [Resonator.Jinhsi, Rarity.Uncommon]],
    aliases: ["Overflowing Radiance"],
  },
  {
    name: Action.ValseOfBloomAndBlight,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [Resonator.Camellya, Rarity.Uncommon]],
    aliases: ["Crimson Blossom", "Floral Ravage"],
  },
  {
    name: Action.MagneticRoar,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [Resonator.Yinlin, Rarity.Uncommon]],
    aliases: ["Lightning Execution", "Electromagnetic Blast"],
  },
  { name: Action.BotanyExperiment, base: Rarity.Uncommon, tags: [[ActionType.ResonanceSkill], [Resonator.Verina]] },
  {
    name: Action.WhispersInAFleetingDream,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [Resonator.Phrolova, Rarity.Uncommon]],
  },
  {
    name: Action.SwordToBearTheirNames,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [Resonator.Cartethyia, Rarity.Uncommon]],
  },
  {
    name: Action.RestlessWatch,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [Resonator.Zani, Rarity.Uncommon]],
    aliases: ["Standard Defense Protocol", "Crisis Response Protocol", "Pinpoint Strike", "Targeted Action",
      "Forcible Riposte"],
  },
  {
    name: Action.WarriorsBlade,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [Resonator.Augusta, Rarity.Uncommon], [MotionValue.Over500, Rarity.Rare]],
  },
  {
    name: Action.ForesightFugue,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [Resonator.Iuno, Rarity.Uncommon]],
    aliases: ["Pulse of Origins", "Closing Refrain", "Unfinished Refrain", "Arc Beyond the Edge"],
  },
  {
    name: Action.FracturedComposition,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [Resonator.Chisa, Rarity.Uncommon]],
    aliases: ["Eye of Unraveling", "Serrated Loop"],
  },
  {
    name: Action.AncientArts,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceSkill, Rarity.Uncommon], [Resonator.Lingyang, Rarity.Uncommon]],
    aliases: ["Furious Punches"],
  },
  {
    name: Action.ProtocolBreach,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceSkill], [Resonator.Lucy, Rarity.Uncommon]],
    aliases: ["Payload", "Pulse Interference", "Deadlock"],
  },
  {
    name: Action.ExterminationOrder,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [Resonator.Calcharo, Rarity.Uncommon]],
  },

  { name: Action.Manifestation, base: Rarity.Rare, tags: [[ActionType.ResonanceSkill], [Resonator.Zhezhi]] },
  {
    name: Action.ToWhereLightShines,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceSkill], [Resonator.Phoebe]],
    aliases: ["Ring of Mirrors", "Chamuel's Star"],
  },
  { name: Action.Deduction, base: Rarity.Rare, tags: [[ActionType.ResonanceSkill], [Resonator.XiangliYao]] },
  { name: Action.AcrobaticTrick, base: Rarity.Rare, tags: [[ActionType.ResonanceSkill], [Resonator.Roccia]] },
  { name: Action.HarmonicAllegro, base: Rarity.Rare, tags: [[ActionType.ResonanceSkill], [Resonator.Ciaccona]] },
  {
    name: Action.DanceWithShadows,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceSkill], [Resonator.Cantarella]],
    aliases: ["Graceful Step", "Flickering Reverie"],
  },
  { name: Action.EternalFrost, base: Rarity.Rare, tags: [[ActionType.ResonanceSkill], [Resonator.Sanhua]] },
  { name: Action.PassionateVariation, base: Rarity.Rare, tags: [[ActionType.ResonanceSkill], [Resonator.Mortefi]] },
  {
    name: Action.SharedVoyage,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceSkill], [Resonator.Aemeath]],
    aliases: ["Sync Strike: Armament Merge", "Sync Strike: Call of Dawn"],
  },
  {
    name: Action.TacticalTweaks,
    base: Rarity.Rare,
    tags: [[ActionType.ResonanceSkill], [Resonator.Rebecca]],
    aliases: ["It's Big Boomin' Time!", "Come 'n' Get Me!"],
  },
  { name: Action.AnchorsAweigh, base: Rarity.Rare, tags: [[ActionType.ResonanceSkill], [Resonator.Brant]] },

  {
    name: Action.ShewolfsHunt,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Lupa]],
    aliases: ["Feral Fang"],
  },
  {
    name: Action.EdgeTranscended,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Galbrena]],
    aliases: ["Encroach", "Ascent of Malice"],
  },
  {
    name: Action.CrimsonFragment,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Danjin]],
    aliases: ["Carmine Gleam", "Crimson Erosion", "Sanguine Pulse"],
  },
  {
    name: Action.Resolution,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Mornye]],
    aliases: ["Expectation Error", "Optimal Solution", "Distributed Array"],
  },
  { name: Action.ZephyrDomain, base: Rarity.Legendary, tags: [[ActionType.ResonanceSkill], [Resonator.Yangyang]] },
  { name: Action.EmergencyPlan, base: Rarity.Legendary, tags: [[ActionType.ResonanceSkill], [Resonator.Baizhi]] },
  {
    name: Action.LynaeStylePalettes,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Lynae]],
    aliases: ["Additive Color"],
  },
  {
    name: Action.ThroughTheGroves,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Qiuyuan]],
    aliases: ["Undaunted Wayfarer"],
  },
  {
    name: Action.RoyanCloseQuartersCombat,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Sigrika]],
    aliases: ["BOOMY BOOM!", "BIG BOOMY BOOM!", "Soliskin to the Aid"],
  },
  {
    name: Action.BubblesAndBaits,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Denia]],
    aliases: ["Phantom Bubble", "Beckon", "Banish"],
  },
  {
    name: Action.Frostblight,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Hiyuki]],
    aliases: ["Frostblight: Jade Cleave", "Frostblight: Petalfall"],
  },
  {
    name: Action.FeathersEdge,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.YangyangXuanling]],
    aliases: ["Sword Stance Switch: Azure", "Sword Stance Switch: Feather"],
  },
  { name: Action.WhizzingFightSpirit, base: Rarity.Legendary, tags: [[ActionType.ResonanceSkill], [Resonator.Chixia]] },

  {
    name: Action.ShiftTrick,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Aalto]],
    aliases: ["Mist Avatar"],
  },
  {
    name: Action.FortifiedDefense,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Taoqi]],
    aliases: ["Rocksteady Shield"],
  },
  {
    name: Action.CalmingAir,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill, Rarity.Uncommon], [Resonator.Jianxin]],
    aliases: ["Chi Counter", "Chi Parry"],
  },
  {
    name: Action.ReunionOfAllTheFallen,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.LuukHerssen]],
    aliases: ["Golden Reflux", "Aureole of Execution"],
  },
  {
    name: Action.FurledCanopyRiftCleaver,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Suoming]],
    aliases: ["Unfurled Canopy: Crimson Gleam"],
  },
  {
    name: Action.InShadowThunderStirs,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Buling]],
  },
  {
    name: Action.SeveringNote,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Qingxiao]],
    aliases: ["Severing Note: Judgement", "Severing Note: Ascendant"],
  },
  {
    name: Action.MalevolentEncounter,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Jingran]],
    aliases: ["Encroaching Yin", "Scorching Yang", "Netherworld Traverse", "Afterlife's Guide"],
  },
  {
    name: Action.VernalScreen,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Suisui]],
    aliases: ["Zephyr Stance", "Drizzle Stance", "Awakening Spring"],
  },
  {
    name: Action.ScrollDivination,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Youhu]],
    aliases: ["Lucky Draw", "Antique Appraisal"],
  },
  {
    name: Action.SearchlightService,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Lumi]],
    aliases: ["Pounce", "Rebound"],
  },
  {
    name: Action.PhantomFrame,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Lucilla]],
    aliases: ["Compensate"],
  },
  {
    name: Action.DreamBlend,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [Resonator.Lily]],
    aliases: ["Nightmare Blend", "Reverie Blend"],
  },
  { name: Action.HeartwardByMoon, base: Rarity.Legendary, tags: [[ActionType.ResonanceSkill], [Resonator.Hsin]] },
  {
    name: Action.LeihuangMaster,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill, Rarity.Uncommon], [Resonator.Yuanwu]],
    aliases: ["Thunder Wedge"],
  },

  {
    name: Action.ResonatingSlashes,
    base: Rarity.Wuwillion,
    tags: [[ActionType.ResonanceSkill], [Resonator.RoverSpectro]],
  },
  {
    name: Action.Ephemeral,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [MotionValue.Over500], [Resonator.Camellya]],
  },
  {
    name: Action.ChromaticSplendor,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [MotionValue.Over500, Rarity.Rare], [Resonator.Carlotta, Rarity.Rare]],
  },
  {
    name: Action.Spotlight,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [MotionValue.Over500, Rarity.Rare], [Resonator.Lucilla, Rarity.Rare]],
  },
  {
    name: Action.EnhancedArcBeyondTheEdge,
    base: Rarity.Common,
    tags: [[ActionType.ResonanceSkill], [MotionValue.Over500, Rarity.Legendary], [Resonator.Iuno, Rarity.Legendary]],
  },
  {
    name: Action.SpecialChiCounter,
    base: Rarity.Legendary,
    tags: [[ActionType.ResonanceSkill], [MotionValue.Over500], [Resonator.Jianxin]],
  },
];
