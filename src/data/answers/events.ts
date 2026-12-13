import type { Answer } from "../answer.js";
import { EventType, ExploreType, MapRegion, Misc, MusicType, Rarity, Version, Year } from "../tags.js";

export const EVENTS: Answer[] = [
  // the Events menu's Permanent tab (the 3.8 datamine's PermanentSort) and events whose help text calls them
  // permanent; Tactical Hologram and the Peaks of Prestige duels are game modes too
  {
    name: "Fantasies of the Thousand Gateways",
    tags: [
      [Misc.Event, Rarity.Common],
      [EventType.Permanent, Rarity.Common],
      [EventType.Roguelike, Rarity.Common],
      [Misc.Waveplates, Rarity.Wuwillion, "Remnant Crystal: Tacet Field rewards at their cost, 2 free a week"],
    ],
    aliases: ["Thousand Gateways", "Remnant Crystal"],
  },
  {
    name: "Phantasma Dreamland",
    tags: [[Misc.Event, Rarity.Common, "Phrolova park sim"], [EventType.Permanent, Rarity.Common]],
  },
  {
    name: "All Out! Towards the Peaks of Prestige",
    tags: [[Misc.Event, Rarity.Common], [EventType.Permanent, Rarity.Common], [EventType.EchoDuel, Rarity.Common]],
    aliases: ["Peaks of Prestige"],
  },
  {
    name: "Tactical Hologram",
    tags: [
      [Misc.Event, Rarity.Common, "boss challenge"],
      [Misc.GameMode, Rarity.Uncommon],
      [EventType.Permanent, Rarity.Common],
    ],
  },

  {
    name: "Tidal Defense Simulator",
    tags: [[Misc.Event, Rarity.Uncommon, "tower defense"], [EventType.Permanent, Rarity.Rare]],
  },
  {
    name: "Banners Never Fall",
    tags: [
      [Misc.Event, Rarity.Uncommon, "city combat"],
      [EventType.Permanent, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Uncommon],
    ],
  },
  {
    name: "Old Man and the Whale",
    tags: [
      [Misc.Event, Rarity.Uncommon],
      [EventType.Permanent, Rarity.Uncommon],
      [MapRegion.Rinascita, Rarity.Uncommon],
    ],
  },
  {
    name: "Dreaming Deep",
    tags: [
      [Misc.Event, Rarity.Uncommon, "Solaris Film Festival"],
      [EventType.Permanent, Rarity.Rare],
      [EventType.Roguelike, Rarity.Uncommon],
    ],
  },
  {
    name: "Stranger Things in Honami",
    tags: [
      [Misc.Event, Rarity.Uncommon],
      [EventType.Permanent, Rarity.Rare],
      [EventType.Combat, Rarity.Uncommon],
      [MapRegion.Ashinohara, Rarity.Uncommon],
    ],
  },
  {
    name: "Mingshen Notices",
    tags: [
      [Misc.Event, Rarity.Uncommon, "cases"],
      [EventType.Permanent, Rarity.Rare],
      [MapRegion.Huanglong, Rarity.Uncommon],
    ],
  },

  {
    name: "Tales of the Isles",
    tags: [
      [Misc.Event, Rarity.Rare],
      [EventType.Permanent, Rarity.Rare],
      [EventType.Exploration, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
    ],
  },
  {
    name: "Cube, Cubic n Cubie",
    tags: [[Misc.Event, Rarity.Rare, "Second Coming of Solaris"], [EventType.Permanent, Rarity.Rare]],
  },
  {
    name: "Your Summer Will Never Wither",
    tags: [
      [Misc.Event, Rarity.Rare, "Ciaccona story"],
      [EventType.Permanent, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
    ],
  },
  {
    name: "Soar to the Beat",
    tags: [
      [Misc.Event, Rarity.Rare, "rhythm"],
      [EventType.Permanent, Rarity.Rare],
      [MapRegion.LahaiRoi, Rarity.Rare],
    ],
  },
  {
    name: "Star Bouncing",
    tags: [
      [Misc.Event, Rarity.Rare],
      [EventType.Permanent, Rarity.Rare],
      [ExploreType.Minigame, Rarity.Rare],
      [MapRegion.LahaiRoi, Rarity.Rare],
    ],
  },
  {
    name: "Lament Recon: Tacet Crisis",
    tags: [
      [Misc.Event, Rarity.Rare, "survivor combat"],
      [EventType.Permanent, Rarity.Rare],
      [MapRegion.LahaiRoi, Rarity.Rare],
    ],
  },
  {
    name: "Second Coming of Solaris: Unwritten Dreams",
    tags: [[Misc.Event, Rarity.Rare, "sim"], [EventType.Permanent, Rarity.Rare]],
    aliases: ["Unwritten Dreams"],
  },
  {
    name: "Blooms for the Shadow",
    tags: [
      [Misc.Event, Rarity.Rare],
      [EventType.Permanent, Rarity.Rare],
      [EventType.Exploration, Rarity.Rare],
      [MapRegion.Huanglong, Rarity.Rare],
    ],
  },
  {
    name: "Somnium Labyrinth",
    tags: [
      [Misc.Event, Rarity.Rare, "Dream Link boss"],
      [EventType.Permanent, Rarity.Rare],
      [MapRegion.Huanglong, Rarity.Rare],
    ],
  },

  {
    name: "Whispers Between Stars",
    tags: [
      [Misc.Event, Rarity.Epic, "school stories"],
      [EventType.Permanent, Rarity.Epic],
      [MapRegion.LahaiRoi, Rarity.Epic],
    ],
  },
  {
    name: "Operation: Frontier Renewal",
    tags: [
      [Misc.Event, Rarity.Epic, "route rebuild"],
      [EventType.Permanent, Rarity.Epic],
      [MapRegion.LahaiRoi, Rarity.Epic],
    ],
  },
  {
    name: "Lahai-Roi Pioneers",
    tags: [
      [Misc.Event, Rarity.Epic],
      [EventType.Permanent, Rarity.Epic],
      [EventType.Exploration, Rarity.Epic],
      [MapRegion.LahaiRoi, Rarity.Epic],
    ],
  },
  {
    name: "Into the Land of Paradox",
    tags: [
      [Misc.Event, Rarity.Epic, "expedition"],
      [EventType.Permanent, Rarity.Epic],
      [MapRegion.LahaiRoi, Rarity.Epic],
    ],
  },
  {
    name: "A Glimpse of Xuanfang",
    tags: [
      [Misc.Event, Rarity.Epic],
      [EventType.Permanent, Rarity.Epic],
      [EventType.Exploration, Rarity.Epic],
      [MapRegion.Huanglong, Rarity.Epic],
    ],
  },
  {
    name: "Past Dreams, Traced Seals",
    tags: [
      [Misc.Event, Rarity.Epic, "Chrono Traces"],
      [EventType.Permanent, Rarity.Epic],
      [MapRegion.Huanglong, Rarity.Epic],
    ],
  },
  {
    name: "Peaks of Prestige: Rekindled Duel",
    tags: [[Misc.Event, Rarity.Epic], [EventType.Permanent, Rarity.Epic], [EventType.EchoDuel, Rarity.Epic]],
    aliases: ["Rekindled Duel"],
  },
  {
    name: "A New Voyage",
    tags: [
      [Misc.Event, Rarity.Epic],
      [EventType.Permanent, Rarity.Epic],
      [EventType.Newcomer, Rarity.Epic],
    ],
  },
  {
    name: "New Voyage Goals",
    tags: [
      [Misc.Event, Rarity.Epic, "free 5-star"],
      [EventType.Permanent, Rarity.Epic],
      [EventType.Newcomer, Rarity.Epic],
    ],
  },

  {
    name: "New Voyage Login",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Permanent, Rarity.Legendary],
      [EventType.Newcomer, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of New Adventure",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Permanent, Rarity.Legendary],
      [EventType.Newcomer, Rarity.Legendary],
    ],
  },
  {
    name: "New Voyage Aid",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Permanent, Rarity.Legendary],
      [EventType.Newcomer, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Thawing Frost",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Permanent, Rarity.Legendary],
      [EventType.Newcomer, Rarity.Legendary],
    ],
  },
  {
    name: "Awakening Journey",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Permanent, Rarity.Legendary],
      [EventType.Newcomer, Rarity.Legendary],
    ],
  },
  {
    name: "Voyage's Beginning",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Permanent, Rarity.Legendary],
      [EventType.Newcomer, Rarity.Legendary],
    ],
  },
  { name: "Hazard Revisited", tags: [[Misc.Event, Rarity.Legendary], [EventType.Permanent, Rarity.Legendary]] },
  // 4.0's new permanent activity, as announced (Noisy Pixel, Dec 11)
  {
    name: "Square Up: Game of Fate",
    tags: [[Misc.Event, Rarity.Legendary], [EventType.Permanent, Rarity.Legendary], [Version.V4_0, Rarity.Legendary]],
    aliases: ["Square Up"],
  },

  {
    name: "Startorch for You",
    tags: [[Misc.Event, Rarity.Wuwillion, "free Rover outfit"], [EventType.Permanent, Rarity.Wuwillion]],
  },

  // limited-time events, launch to 3.8 (the 3.8 text's Activity titles), less the Permanent tab's; a version only
  // where a source confirmed it
  {
    name: "Cubie Derby",
    tags: [[Misc.Event, Rarity.Common], [EventType.Limited, Rarity.Common], [Version.V2_3, Rarity.Common],
      [EventType.Leisure, Rarity.Common]],
  },
  {
    name: "Next Stop: \"Night City\"",
    tags: [[Misc.Event, Rarity.Common], [EventType.Limited, Rarity.Common], [Version.V3_4, Rarity.Common]],
    aliases: ["Night City", "Cyberpunk"],
  },
  {
    name: "Startorch Racing",
    tags: [[Misc.Event, Rarity.Common], [EventType.Limited, Rarity.Common], [Version.V3_0, Rarity.Common],
      [EventType.Leisure, Rarity.Common]],
  },
  { name: "Gilded Nightmarket", tags: [[Misc.Event, Rarity.Common], [EventType.Limited, Rarity.Common],
    [Version.V2_3, Rarity.Common]] },
  {
    name: "It's Carnevale Time!",
    tags: [[Misc.Event, Rarity.Common], [EventType.Limited, Rarity.Common], [Version.V2_0, Rarity.Common],
      [EventType.Exploration, Rarity.Common]],
    aliases: ["Carnevale"],
  },
  { name: "Overdash Club", tags: [[Misc.Event, Rarity.Common], [EventType.Limited, Rarity.Common],
    [Version.V1_0, Rarity.Common], [EventType.Platforming, Rarity.Common]] },

  {
    name: "Night City Roaming",
    tags: [[Misc.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare], [Version.V3_4, Rarity.Uncommon]],
  },
  {
    name: "Lahai-Roi Blocks",
    tags: [[Misc.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare], [Version.V3_2, Rarity.Uncommon],
      [EventType.Leisure, Rarity.Uncommon]],
  },
  {
    name: "Cubie Wars",
    tags: [[Misc.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare], [Version.V3_7, Rarity.Uncommon],
      [EventType.Leisure, Rarity.Uncommon]],
  },
  {
    name: "Tactical Simulacra: Off Tune",
    tags: [[Misc.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare], [Version.V2_8, Rarity.Uncommon],
      [EventType.Combat, Rarity.Uncommon]],
    aliases: ["Tactical Simulacra"],
  },
  { name: "Alloy Smelt", tags: [[Misc.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare],
    [Version.V1_0, Rarity.Uncommon], [EventType.Combat, Rarity.Uncommon]] },
  { name: "Echo Hunters", tags: [[Misc.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare],
    [Version.V1_0, Rarity.Uncommon]] },
  {
    name: "Winds of the Past",
    tags: [[Misc.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare], [Version.V2_2, Rarity.Uncommon],
      [EventType.Exploration, Rarity.Uncommon]],
  },
  { name: "Glamour Couture", tags: [[Misc.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare]] },
  { name: "Cubie Derby: Championship", tags: [[Misc.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare],
    [Version.V3_3, Rarity.Uncommon], [EventType.Leisure, Rarity.Uncommon]] },
  { name: "Ragunna Sales Blitz!", tags: [[Misc.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare],
    [Version.V1_4, Rarity.Uncommon]] },
  { name: "Apex Ragunna", tags: [[Misc.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare],
    [Version.V2_1, Rarity.Uncommon], [EventType.Leisure, Rarity.Uncommon]] },
  { name: "Wuthering Exploration", tags: [[Misc.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare],
    [Version.V1_0, Rarity.Uncommon], [Version.V1_2, Rarity.Uncommon], [Version.V2_2, Rarity.Uncommon],
    [Version.V2_5, Rarity.Uncommon], [EventType.Exploration, Rarity.Uncommon]] },
  { name: "Persona Sonic", tags: [[Misc.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Uncommon],
    [Version.V3_0, Rarity.Uncommon], [Version.V3_2, Rarity.Uncommon]] },

  { name: "Bountiful Crescendo", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare]] },
  { name: "Ascendant Aces", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V1_4, Rarity.Rare], [EventType.Combat, Rarity.Rare]] },
  {
    name: "Virtual Crisis: Prototype Trials",
    tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare], [Version.V2_2, Rarity.Rare],
      [EventType.Combat, Rarity.Rare]],
    aliases: ["Virtual Crisis"],
  },
  { name: "Tidal Festivities", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V2_3, Rarity.Rare]] },
  { name: "Dances For Spring's Return", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V2_0, Rarity.Rare]] },
  { name: "Full Throttle! Bolt & Blitz!", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V3_1, Rarity.Rare], [EventType.Combat, Rarity.Rare]] },
  { name: "Rein Back! Migration Mayhem!", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V3_1, Rarity.Rare], [EventType.Leisure, Rarity.Rare]] },
  { name: "Where Stars Cascade Down", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V3_1, Rarity.Rare], [EventType.Leisure, Rarity.Rare]] },
  { name: "Herald of New Tides", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare]] },
  {
    name: "Crossworld Sync: Pt. 1",
    tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare], [Version.V3_2, Rarity.Rare]],
    aliases: ["Crossworld Sync"],
  },
  {
    name: "Second Coming of Solaris: Collab Season",
    tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare], [Version.V3_3, Rarity.Rare]],
  },
  {
    name: "Speed up! F.U.E.L. Instrumentality Project!",
    tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare], [Version.V3_2, Rarity.Rare],
      [EventType.Leisure, Rarity.Rare]],
    aliases: ["F.U.E.L."],
  },
  { name: "TERM-X: Outreach", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare]] },
  { name: "Knights of the Wild", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V3_2, Rarity.Rare], [EventType.Combat, Rarity.Rare]] },
  { name: "Marks of the Wild", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V2_6, Rarity.Rare], [EventType.Leisure, Rarity.Rare]] },
  { name: "Moonlit Revelation", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V2_6, Rarity.Rare], [EventType.Login, Rarity.Rare]] },
  { name: "Waking Moon Fishing", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V3_7, Rarity.Rare]] },
  { name: "In Search of Lost Jade", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V3_5, Rarity.Rare]] },
  { name: "Cloud Riders", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare]] },
  { name: "Echo Erase", tags: [[Misc.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V3_7, Rarity.Rare], [EventType.Leisure, Rarity.Rare]] },
  {
    name: "Lollo Campaign",
    tags: [
      [Misc.Event, Rarity.Rare],
      [EventType.Limited, Rarity.Rare],
      [Version.V1_1, Rarity.Rare],
      [EventType.Commission, Rarity.Rare],
    ],
  },
  {
    name: "By Moon's Grace",
    tags: [
      [Misc.Music, Rarity.Rare],
      [Misc.Event, Rarity.Rare],
      [EventType.Limited, Rarity.Rare, "Moon-Chasing Festival event"],
      [Version.V1_2, Rarity.Rare],
      [MusicType.Single, Rarity.Rare],
      [Year.Y2024, Rarity.Rare],
      [EventType.Leisure, Rarity.Rare],
    ],
    aliases: ["By Moons Grace"],
  },
  {
    name: "Reprise of Tides",
    tags: [[Misc.Event, Rarity.Rare, "returnee event"], [EventType.Limited, Rarity.Rare], [Version.V1_2, Rarity.Rare]],
  },

  {
    name: "Pincer Maneuver Warriors I",
    tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic], [EventType.Combat, Rarity.Epic]],
    aliases: ["Pincer Maneuver Warriors"],
  },
  { name: "Doubled Pawns Matrix: Pilot", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_0, Rarity.Epic], [EventType.Combat, Rarity.Epic]] },
  { name: "Lament Recon: Solaris Soldier", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V2_7, Rarity.Epic], [EventType.Roguelike, Rarity.Epic]] },
  { name: "Infinite Battle Simulation", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V1_3, Rarity.Epic], [EventType.Combat, Rarity.Epic]] },
  {
    name: "John Wicktorio: No Debts for Old Men",
    tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic], [Version.V2_0, Rarity.Epic],
      [EventType.Combat, Rarity.Epic]],
    aliases: ["John Wicktorio"],
  },
  { name: "Blade Hunter: Wilderness", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_1, Rarity.Epic], [EventType.Combat, Rarity.Epic]] },
  { name: "Artisan's Search", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_7, Rarity.Epic], [EventType.Combat, Rarity.Epic]] },
  { name: "Overflowing Picture Book", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V2_5, Rarity.Epic], [EventType.Leisure, Rarity.Epic]] },
  { name: "Windrider Project", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V2_6, Rarity.Epic]] },
  { name: "Matrix Reform", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_4, Rarity.Epic], [EventType.Leisure, Rarity.Epic]] },
  { name: "Instant Flashlight", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_4, Rarity.Epic]] },
  { name: "Aced! Combat Mastery Test!", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_3, Rarity.Epic], [EventType.Combat, Rarity.Epic]] },
  { name: "Lollo Express: Promise Delivered", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_3, Rarity.Epic], [EventType.Commission, Rarity.Epic]] },
  { name: "Search for It! Bits of Lahai-Roi", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V2_8, Rarity.Epic], [EventType.Exploration, Rarity.Epic]] },
  { name: "Into the Memory Program!", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_3, Rarity.Epic]] },
  { name: "Veins of the Frostlands", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_1, Rarity.Epic]] },
  { name: "The Strings Remember", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_6, Rarity.Epic], [EventType.Leisure, Rarity.Epic]] },
  { name: "The Flaming Red in Memory", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_2, Rarity.Epic]] },
  { name: "Freeze Frame: Action Highlights", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V2_7, Rarity.Epic], [EventType.Combat, Rarity.Epic]] },
  { name: "Gifts of Celestial Light", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V1_1, Rarity.Epic], [EventType.Login, Rarity.Epic]] },
  { name: "Gifts of Lunar Radiance", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [EventType.Login, Rarity.Epic], [Version.V1_2, Rarity.Epic]] },
  { name: "Gifts of Joyous Tunes", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [EventType.Login, Rarity.Epic], [Version.V2_0, Rarity.Epic]] },
  { name: "Gifts of Soft Snow", tags: [[Misc.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [EventType.Login, Rarity.Epic], [Version.V3_1, Rarity.Epic]] },
  {
    name: "Signs of a Silent Star",
    tags: [
      [Misc.Event, Rarity.Epic],
      [EventType.Limited, Rarity.Epic],
      [Version.V3_0, Rarity.Epic],
      [EventType.Leisure, Rarity.Epic],
    ],
  },
  {
    name: "Gifts of Grand Celebration",
    tags: [
      [Misc.Event, Rarity.Epic, "anniversary login event"],
      [EventType.Limited, Rarity.Epic],
      [Version.V2_3, Rarity.Epic], [EventType.Login, Rarity.Epic],
    ],
  },

  { name: "Rumbling Hollows", tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V1_0, Rarity.Legendary], [EventType.Combat, Rarity.Legendary]] },
  { name: "Chord Cleansing", tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V3_3, Rarity.Legendary]] },
  { name: "Intensive Training", tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V1_0, Rarity.Legendary]] },
  { name: "Solaris Weather Forecast", tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V1_3, Rarity.Legendary], [EventType.Platforming, Rarity.Legendary]] },
  { name: "Avinoleum Travel Atlas", tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V2_2, Rarity.Legendary], [EventType.Exploration, Rarity.Legendary]] },
  { name: "Beyond the Waves", tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V1_4, Rarity.Legendary], [Version.V2_1, Rarity.Legendary], [Version.V3_3, Rarity.Legendary],
    [Version.V3_7, Rarity.Legendary], [EventType.Commission, Rarity.Legendary]] },
  { name: "Tales from Mt. Firmament", tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V1_1, Rarity.Legendary], [EventType.Exploration, Rarity.Legendary]] },
  { name: "Parade of Stars", tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V1_3, Rarity.Legendary]] },
  { name: "Hunt of Ash and Steel", tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V2_6, Rarity.Legendary], [EventType.Exploration, Rarity.Legendary]] },
  { name: "Traces of Mt. Firmament", tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V1_1, Rarity.Legendary]] },
  { name: "Deep Sea Survey", tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V2_5, Rarity.Legendary]] },
  { name: "Bountiful Waves", tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary]] },
  {
    name: "Solaris New Voyage Celebration",
    tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
      [EventType.Newcomer, Rarity.Legendary]],
  },
  {
    name: "Do Echoids Dream of Electric Sheep?",
    tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary], [Version.V1_2, Rarity.Legendary],
      [EventType.Combat, Rarity.Legendary]],
  },
  { name: "Whither the Wind", tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary]] },
  { name: "Gifts of Freshers Week", tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [EventType.Login, Rarity.Legendary], [Version.V3_0, Rarity.Legendary]] },
  {
    name: "Lollo Campaign: Comeback",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_0, Rarity.Legendary],
      [EventType.Commission, Rarity.Legendary],
    ],
  },
  {
    name: "Lollo Campaign: Set Sail",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_2, Rarity.Legendary],
      [EventType.Commission, Rarity.Legendary],
    ],
  },
  {
    name: "Lollo Campaign: Verification",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_4, Rarity.Legendary],
      [EventType.Commission, Rarity.Legendary],
    ],
  },
  {
    name: "Lollo Campaign: Ice Savior",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_7, Rarity.Legendary],
      [EventType.Commission, Rarity.Legendary],
    ],
  },
  {
    name: "Lollo Campaign: Rising Anew",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_8, Rarity.Legendary],
      [EventType.Commission, Rarity.Legendary],
    ],
  },
  {
    name: "Depths of Illusive Realm: Carnival in Slumberland",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V1_2, Rarity.Legendary],
      [EventType.Combat, Rarity.Legendary],
    ],
    aliases: ["Carnival in Slumberland"],
  },
  {
    name: "Fairy Tale's Finale",
    tags: [
      [Misc.Event, Rarity.Legendary, "co-op combat event"],
      [EventType.Limited, Rarity.Legendary],
      [Version.V1_3, Rarity.Legendary],
    ],
    aliases: ["Fairy Tales Finale"],
  },
  {
    name: "Depths of Illusive Realm: Phantasm Amass",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V1_4, Rarity.Legendary],
      [EventType.Combat, Rarity.Legendary],
    ],
    aliases: ["Phantasm Amass"],
  },
  {
    name: "Although Colors Have No Form",
    tags: [
      [Misc.Event, Rarity.Legendary, "co-op challenge event"],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_0, Rarity.Legendary],
      [EventType.Combat, Rarity.Legendary],
    ],
    aliases: ["Although Colours Have No Form"],
  },
  {
    name: "Ragunna Weather Forecast",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_2, Rarity.Legendary],
      [EventType.Platforming, Rarity.Legendary],
    ],
  },
  {
    name: "Septimont Weather Forecast",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_7, Rarity.Legendary],
      [EventType.Platforming, Rarity.Legendary],
    ],
  },
  {
    name: "Virtual Crisis: Frontier Trials",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_4, Rarity.Legendary],
      [EventType.Combat, Rarity.Legendary],
    ],
    aliases: ["Frontier Trials"],
  },
  {
    name: "Second Coming of Solaris: Ultra",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_6, Rarity.Legendary],
      [EventType.Leisure, Rarity.Legendary],
    ],
  },
  {
    name: "Memory Travelogue",
    tags: [
      [Misc.Event, Rarity.Legendary, "anniversary photo event"],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
    ],
  },
  {
    name: "Resounding Waves",
    tags: [
      [Misc.Event, Rarity.Legendary, "anniversary in numbers"],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
    ],
  },
  {
    name: "Capturing Starlight",
    tags: [
      [Misc.Event, Rarity.Legendary, "photo collection event"],
      [EventType.Limited, Rarity.Legendary],
      [Version.V3_0, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Grand Reunion",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Melodic Verses",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Blue Water",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_1, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of the Still Tides",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_2, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Applause",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_4, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Grand Symphony",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_5, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of the Hunt",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_6, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of the Moon Roamer",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_6, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Approaching Dawn",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_7, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Ink Song",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_7, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Amber",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_8, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  // 4.0's, as announced (Noisy Pixel, Dec 11), each typed as it says
  {
    name: "Buffalo Gold Rush",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V4_0, Rarity.Legendary],
      [EventType.Exploration, Rarity.Legendary],
    ],
  },
  {
    name: "Mechsuit Prime",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V4_0, Rarity.Legendary],
      [EventType.Combat, Rarity.Legendary],
    ],
  },
  {
    name: "Traces of the Past",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V4_0, Rarity.Legendary],
      [EventType.Leisure, Rarity.Legendary],
    ],
  },
  {
    name: "New Fed, Old Scars",
    tags: [
      [Misc.Event, Rarity.Legendary, "photo collection"],
      [EventType.Limited, Rarity.Legendary],
      [Version.V4_0, Rarity.Legendary],
    ],
  },
  {
    name: "Dream in the Shell",
    tags: [
      [Misc.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V4_0, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Wilderness",
    tags: [[Misc.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary], [Version.V4_0, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary]],
  },

  { name: "Gifts of Gratitude", tags: [[Misc.Event, Rarity.Wuwillion], [EventType.Limited, Rarity.Wuwillion],
    [EventType.Login, Rarity.Wuwillion], [Version.V1_1, Rarity.Wuwillion]] },
];
