import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const SKILLS: Entry[] = [
  // the Resonance Skill tab's title for each resonator of LIBERATIONS (encore.moe's EN character data), its named
  // sub-skills as aliases; the One in a Wuwillion is the starter Rover's, used from the tutorial on, named by none
  {
    thing: Thing.Wingblade,
    base: Rarity.Common,
  },
  { thing: Thing.Thunderclap, base: Rarity.Common },
  {
    thing: Thing.FlamingWoolies,
    base: Rarity.Common,
    aliases: ["Energetic Welcome"],
  },
  { thing: Thing.ChaosTheory, base: Rarity.Common },
  { thing: Thing.Windqueller, base: Rarity.Common },
  {
    thing: Thing.TripartiteFlames,
    base: Rarity.Common,
    aliases: ["True Sight: Capture", "True Sight: Conquest", "True Sight: Charge"],
  },
  {
    thing: Thing.ArtOfViolence,
    base: Rarity.Common,
    aliases: ["Dispersion"],
  },

  {
    thing: Thing.IllusionBreaker,
    base: Rarity.Common,
    aliases: ["Awakening Gale", "Skyfall Severance"],
  },
  {
    thing: Thing.TrailingLightsOfEons,
    base: Rarity.Common,
    aliases: ["Overflowing Radiance"],
  },
  {
    thing: Thing.ValseOfBloomAndBlight,
    base: Rarity.Common,
    aliases: ["Crimson Blossom", "Floral Ravage"],
  },
  {
    thing: Thing.MagneticRoar,
    base: Rarity.Common,
    aliases: ["Lightning Execution", "Electromagnetic Blast"],
  },
  { thing: Thing.BotanyExperiment, base: Rarity.Uncommon },
  {
    thing: Thing.WhispersInAFleetingDream,
    base: Rarity.Common,
  },
  {
    thing: Thing.SwordToBearTheirNames,
    base: Rarity.Common,
  },
  {
    thing: Thing.RestlessWatch,
    base: Rarity.Common,
    aliases: ["Standard Defense Protocol", "Crisis Response Protocol", "Pinpoint Strike", "Targeted Action",
      "Forcible Riposte"],
  },
  {
    thing: Thing.WarriorsBlade,
    base: Rarity.Common,
  },
  {
    thing: Thing.ForesightFugue,
    base: Rarity.Common,
    aliases: ["Pulse of Origins", "Closing Refrain", "Unfinished Refrain", "Arc Beyond the Edge"],
  },
  {
    thing: Thing.FracturedComposition,
    base: Rarity.Common,
    aliases: ["Eye of Unraveling", "Serrated Loop"],
  },
  {
    thing: Thing.AncientArts,
    base: Rarity.Rare,
    aliases: ["Furious Punches"],
  },
  {
    thing: Thing.ProtocolBreach,
    base: Rarity.Rare,
    aliases: ["Payload", "Pulse Interference", "Deadlock"],
  },
  {
    thing: Thing.ExterminationOrder,
    base: Rarity.Common,
  },

  { thing: Thing.Manifestation, base: Rarity.Rare },
  {
    thing: Thing.ToWhereLightShines,
    base: Rarity.Rare,
    aliases: ["Ring of Mirrors", "Chamuel's Star"],
  },
  { thing: Thing.Deduction, base: Rarity.Rare },
  { thing: Thing.AcrobaticTrick, base: Rarity.Rare },
  { thing: Thing.HarmonicAllegro, base: Rarity.Rare },
  {
    thing: Thing.DanceWithShadows,
    base: Rarity.Rare,
    aliases: ["Graceful Step", "Flickering Reverie"],
  },
  { thing: Thing.EternalFrost, base: Rarity.Rare },
  { thing: Thing.PassionateVariation, base: Rarity.Rare },
  {
    thing: Thing.SharedVoyage,
    base: Rarity.Rare,
    aliases: ["Sync Strike: Armament Merge", "Sync Strike: Call of Dawn"],
  },
  {
    thing: Thing.TacticalTweaks,
    base: Rarity.Rare,
    aliases: ["It's Big Boomin' Time!", "Come 'n' Get Me!"],
  },
  { thing: Thing.AnchorsAweigh, base: Rarity.Rare },

  {
    thing: Thing.ShewolfsHunt,
    base: Rarity.Legendary,
    aliases: ["Feral Fang"],
  },
  {
    thing: Thing.EdgeTranscended,
    base: Rarity.Legendary,
    aliases: ["Encroach", "Ascent of Malice"],
  },
  {
    thing: Thing.CrimsonFragment,
    base: Rarity.Legendary,
    aliases: ["Carmine Gleam", "Crimson Erosion", "Sanguine Pulse"],
  },
  {
    thing: Thing.Resolution,
    base: Rarity.Legendary,
    aliases: ["Expectation Error", "Optimal Solution", "Distributed Array"],
  },
  { thing: Thing.ZephyrDomain, base: Rarity.Legendary },
  { thing: Thing.EmergencyPlan, base: Rarity.Legendary },
  {
    thing: Thing.LynaeStylePalettes,
    base: Rarity.Legendary,
    aliases: ["Additive Color"],
  },
  {
    thing: Thing.ThroughTheGroves,
    base: Rarity.Legendary,
    aliases: ["Undaunted Wayfarer"],
  },
  {
    thing: Thing.RoyanCloseQuartersCombat,
    base: Rarity.Legendary,
    aliases: ["BOOMY BOOM!", "BIG BOOMY BOOM!", "Soliskin to the Aid"],
  },
  {
    thing: Thing.BubblesAndBaits,
    base: Rarity.Legendary,
    aliases: ["Phantom Bubble", "Beckon", "Banish"],
  },
  {
    thing: Thing.Frostblight,
    base: Rarity.Legendary,
    aliases: ["Frostblight: Jade Cleave", "Frostblight: Petalfall"],
  },
  {
    thing: Thing.FeathersEdge,
    base: Rarity.Legendary,
    aliases: ["Sword Stance Switch: Azure", "Sword Stance Switch: Feather"],
  },
  { thing: Thing.WhizzingFightSpirit, base: Rarity.Legendary },

  {
    thing: Thing.ShiftTrick,
    base: Rarity.Legendary,
    aliases: ["Mist Avatar"],
  },
  {
    thing: Thing.FortifiedDefense,
    base: Rarity.Legendary,
    aliases: ["Rocksteady Shield"],
  },
  {
    thing: Thing.CalmingAir,
    base: Rarity.Legendary,
    aliases: ["Chi Counter", "Chi Parry"],
  },
  {
    thing: Thing.ReunionOfAllTheFallen,
    base: Rarity.Legendary,
    aliases: ["Golden Reflux", "Aureole of Execution"],
  },
  {
    thing: Thing.FurledCanopyRiftCleaver,
    base: Rarity.Legendary,
    aliases: ["Unfurled Canopy: Crimson Gleam"],
  },
  {
    thing: Thing.InShadowThunderStirs,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.SeveringNote,
    base: Rarity.Legendary,
    aliases: ["Severing Note: Judgement", "Severing Note: Ascendant"],
  },
  {
    thing: Thing.MalevolentEncounter,
    base: Rarity.Legendary,
    aliases: ["Encroaching Yin", "Scorching Yang", "Netherworld Traverse", "Afterlife's Guide"],
  },
  {
    thing: Thing.VernalScreen,
    base: Rarity.Legendary,
    aliases: ["Zephyr Stance", "Drizzle Stance", "Awakening Spring"],
  },
  {
    thing: Thing.ScrollDivination,
    base: Rarity.Legendary,
    aliases: ["Lucky Draw", "Antique Appraisal"],
  },
  {
    thing: Thing.SearchlightService,
    base: Rarity.Legendary,
    aliases: ["Pounce", "Rebound"],
  },
  {
    thing: Thing.PhantomFrame,
    base: Rarity.Legendary,
    aliases: ["Compensate"],
  },
  {
    thing: Thing.DreamBlend,
    base: Rarity.Legendary,
    aliases: ["Nightmare Blend", "Reverie Blend"],
  },
  { thing: Thing.HeartwardByMoon, base: Rarity.Legendary },
  {
    thing: Thing.LeihuangMaster,
    base: Rarity.Legendary,
    aliases: ["Thunder Wedge"],
  },

  {
    thing: Thing.ResonatingSlashes,
    base: Rarity.Wuwillion,
  },
  {
    thing: Thing.Ephemeral,
    base: Rarity.Common,
  },
  {
    thing: Thing.ChromaticSplendor,
    base: Rarity.Common,
  },
  {
    thing: Thing.Spotlight,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.EnhancedArcBeyondTheEdge,
    base: Rarity.Common,
  },
  {
    thing: Thing.SpecialChiCounter,
    base: Rarity.Legendary,
  },
];
