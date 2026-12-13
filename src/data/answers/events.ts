import type { Answer } from "../answer.js";
import { EventType, ExploreType, Kind, MapRegion, Misc, MusicType, Rarity, Source, Version, Year } from "../tags.js";

export const EVENTS: Answer[] = [
  // the Events menu's Permanent tab (the 3.8 datamine's PermanentSort) and events whose help text calls them
  // permanent; Tactical Hologram and the Peaks of Prestige duels are game modes too
  {
    name: "Fantasies of the Thousand Gateways",
    tags: [
      [Kind.Event, Rarity.Common],
      [EventType.Permanent, Rarity.Common],
      [EventType.Roguelike, Rarity.Common],
      [Misc.Waveplates, Rarity.Wuwillion, "Remnant Crystal: Tacet Field rewards at their cost, 2 free a week"],
    ],
    aliases: ["Thousand Gateways", "Remnant Crystal"],
  },
  {
    name: "Phantasma Dreamland",
    tags: [[Kind.Event, Rarity.Common, "Phrolova park sim"], [EventType.Permanent, Rarity.Common]],
  },
  {
    name: "All Out! Towards the Peaks of Prestige",
    tags: [[Kind.Event, Rarity.Common], [EventType.Permanent, Rarity.Common], [EventType.EchoDuel, Rarity.Common]],
    aliases: ["Peaks of Prestige"],
  },
  {
    name: "Tactical Hologram",
    tags: [
      [Kind.Event, Rarity.Common, "boss challenge"],
      [Kind.GameMode, Rarity.Uncommon],
      [EventType.Permanent, Rarity.Common],
    ],
  },

  {
    name: "Tidal Defense Simulator",
    tags: [[Kind.Event, Rarity.Uncommon, "tower defense"], [EventType.Permanent, Rarity.Rare]],
  },
  {
    name: "Banners Never Fall",
    tags: [
      [Kind.Event, Rarity.Uncommon, "city combat"],
      [EventType.Permanent, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Uncommon],
    ],
  },
  {
    name: "Old Man and the Whale",
    tags: [
      [Kind.Event, Rarity.Uncommon],
      [EventType.Permanent, Rarity.Uncommon],
      [Source.Fishing, Rarity.Uncommon],
      [MapRegion.Rinascita, Rarity.Uncommon],
    ],
  },
  {
    name: "Dreaming Deep",
    tags: [
      [Kind.Event, Rarity.Uncommon, "Solaris Film Festival"],
      [EventType.Permanent, Rarity.Rare],
      [EventType.Roguelike, Rarity.Uncommon],
    ],
  },
  {
    name: "Stranger Things in Honami",
    tags: [
      [Kind.Event, Rarity.Uncommon],
      [EventType.Permanent, Rarity.Rare],
      [EventType.Combat, Rarity.Uncommon],
      [MapRegion.ChronoriftMetropolis, Rarity.Uncommon],
    ],
  },
  {
    name: "Mingshen Notices",
    tags: [
      [Kind.Event, Rarity.Uncommon, "cases"],
      [EventType.Permanent, Rarity.Rare],
      [MapRegion.Huanglong, Rarity.Uncommon],
    ],
  },

  {
    name: "Tales of the Isles",
    tags: [
      [Kind.Event, Rarity.Rare],
      [EventType.Permanent, Rarity.Rare],
      [EventType.Exploration, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
    ],
  },
  {
    name: "Cube, Cubic n Cubie",
    tags: [[Kind.Event, Rarity.Rare, "Second Coming of Solaris"], [EventType.Permanent, Rarity.Rare]],
  },
  {
    name: "Your Summer Will Never Wither",
    tags: [
      [Kind.Event, Rarity.Rare, "Ciaccona story"],
      [EventType.Permanent, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
    ],
  },
  {
    name: "Soar to the Beat",
    tags: [
      [Kind.Event, Rarity.Rare, "rhythm"],
      [EventType.Permanent, Rarity.Rare],
      [MapRegion.RoyaFrostlands, Rarity.Rare],
    ],
  },
  {
    name: "Star Bouncing",
    tags: [
      [Kind.Event, Rarity.Rare],
      [EventType.Permanent, Rarity.Rare],
      [ExploreType.Minigame, Rarity.Rare],
      [MapRegion.RoyaFrostlands, Rarity.Rare],
    ],
  },
  {
    name: "Lament Recon: Tacet Crisis",
    tags: [
      [Kind.Event, Rarity.Rare, "survivor combat"],
      [EventType.Permanent, Rarity.Rare],
      [MapRegion.RoyaFrostlands, Rarity.Rare],
    ],
  },
  {
    name: "Second Coming of Solaris: Unwritten Dreams",
    tags: [[Kind.Event, Rarity.Rare, "sim"], [EventType.Permanent, Rarity.Rare]],
    aliases: ["Unwritten Dreams"],
  },
  {
    name: "Blooms for the Shadow",
    tags: [
      [Kind.Event, Rarity.Rare],
      [EventType.Permanent, Rarity.Rare],
      [EventType.Exploration, Rarity.Rare],
      [MapRegion.Huanglong, Rarity.Rare],
    ],
  },
  {
    name: "Somnium Labyrinth",
    tags: [
      [Kind.Event, Rarity.Rare, "Dream Link boss"],
      [EventType.Permanent, Rarity.Rare],
      [MapRegion.Huanglong, Rarity.Rare],
    ],
  },

  {
    name: "Whispers Between Stars",
    tags: [
      [Kind.Event, Rarity.Epic, "school stories"],
      [EventType.Permanent, Rarity.Epic],
      [MapRegion.RoyaFrostlands, Rarity.Epic],
    ],
  },
  {
    name: "Operation: Frontier Renewal",
    tags: [
      [Kind.Event, Rarity.Epic, "route rebuild"],
      [EventType.Permanent, Rarity.Epic],
      [MapRegion.RoyaFrostlands, Rarity.Epic],
    ],
  },
  {
    name: "Lahai-Roi Pioneers",
    tags: [
      [Kind.Event, Rarity.Epic],
      [EventType.Permanent, Rarity.Epic],
      [EventType.Exploration, Rarity.Epic],
      [MapRegion.RoyaFrostlands, Rarity.Epic],
    ],
  },
  {
    name: "Into the Land of Paradox",
    tags: [
      [Kind.Event, Rarity.Epic, "expedition"],
      [EventType.Permanent, Rarity.Epic],
      [MapRegion.RoyaFrostlands, Rarity.Epic],
    ],
  },
  {
    name: "A Glimpse of Xuanfang",
    tags: [
      [Kind.Event, Rarity.Epic],
      [EventType.Permanent, Rarity.Epic],
      [EventType.Exploration, Rarity.Epic],
      [MapRegion.Huanglong, Rarity.Epic],
    ],
  },
  {
    name: "Past Dreams, Traced Seals",
    tags: [
      [Kind.Event, Rarity.Epic, "Chrono Traces"],
      [EventType.Permanent, Rarity.Epic],
      [MapRegion.Huanglong, Rarity.Epic],
    ],
  },
  {
    name: "Peaks of Prestige: Rekindled Duel",
    tags: [[Kind.Event, Rarity.Epic], [EventType.Permanent, Rarity.Epic], [EventType.EchoDuel, Rarity.Epic]],
    aliases: ["Rekindled Duel"],
  },
  {
    name: "A New Voyage",
    tags: [
      [Kind.Event, Rarity.Epic],
      [EventType.Permanent, Rarity.Epic],
      [EventType.Newcomer, Rarity.Epic],
    ],
  },
  {
    name: "New Voyage Goals",
    tags: [
      [Kind.Event, Rarity.Epic, "free 5-star"],
      [EventType.Permanent, Rarity.Epic],
      [EventType.Newcomer, Rarity.Epic],
    ],
  },

  {
    name: "New Voyage Login",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Permanent, Rarity.Legendary],
      [EventType.Newcomer, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of New Adventure",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Permanent, Rarity.Legendary],
      [EventType.Newcomer, Rarity.Legendary],
    ],
  },
  {
    name: "New Voyage Aid",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Permanent, Rarity.Legendary],
      [EventType.Newcomer, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Thawing Frost",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Permanent, Rarity.Legendary],
      [EventType.Newcomer, Rarity.Legendary],
    ],
  },
  {
    name: "Awakening Journey",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Permanent, Rarity.Legendary],
      [EventType.Newcomer, Rarity.Legendary],
    ],
  },
  {
    name: "Voyage's Beginning",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Permanent, Rarity.Legendary],
      [EventType.Newcomer, Rarity.Legendary],
    ],
  },
  { name: "Hazard Revisited", tags: [[Kind.Event, Rarity.Legendary], [EventType.Permanent, Rarity.Legendary]] },
  // 4.0's new permanent activity, as announced (Noisy Pixel, Dec 11)
  {
    name: "Square Up: Game of Fate",
    tags: [[Kind.Event, Rarity.Legendary], [EventType.Permanent, Rarity.Legendary], [Version.V4_0, Rarity.Legendary]],
    aliases: ["Square Up"],
  },

  {
    name: "Startorch for You",
    tags: [[Kind.Event, Rarity.Wuwillion, "free Rover outfit"], [EventType.Permanent, Rarity.Wuwillion]],
  },

  // limited-time events, launch to 3.8 (the 3.8 text's Activity titles), less the Permanent tab's; a version only
  // where a source confirmed it
  {
    name: "Cubie Derby",
    tags: [[Kind.Event, Rarity.Common], [EventType.Limited, Rarity.Common], [Version.V2_3, Rarity.Common],
      [EventType.Leisure, Rarity.Common]],
  },
  {
    name: "Next Stop: \"Night City\"",
    tags: [[Kind.Event, Rarity.Common], [EventType.Limited, Rarity.Common], [Version.V3_4, Rarity.Common]],
    aliases: ["Night City", "Cyberpunk"],
  },
  {
    name: "Startorch Racing",
    tags: [[Kind.Event, Rarity.Common], [EventType.Limited, Rarity.Common], [Version.V3_0, Rarity.Common],
      [EventType.Leisure, Rarity.Common]],
  },
  { name: "Gilded Nightmarket", tags: [[Kind.Event, Rarity.Common], [EventType.Limited, Rarity.Common],
    [Version.V2_3, Rarity.Common]] },
  {
    name: "It's Carnevale Time!",
    tags: [[Kind.Event, Rarity.Common], [EventType.Limited, Rarity.Common], [Version.V2_0, Rarity.Common],
      [EventType.Exploration, Rarity.Common]],
    aliases: ["Carnevale"],
  },
  { name: "Overdash Club", tags: [[Kind.Event, Rarity.Common], [EventType.Limited, Rarity.Common],
    [Version.V1_0, Rarity.Common], [EventType.Platforming, Rarity.Common]] },

  {
    name: "Night City Roaming",
    tags: [[Kind.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare], [Version.V3_4, Rarity.Uncommon]],
  },
  {
    name: "Lahai-Roi Blocks",
    tags: [[Kind.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare], [Version.V3_2, Rarity.Uncommon],
      [EventType.Leisure, Rarity.Uncommon]],
  },
  {
    name: "Cubie Wars",
    tags: [[Kind.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare], [Version.V3_7, Rarity.Uncommon],
      [EventType.Leisure, Rarity.Uncommon]],
  },
  {
    name: "Tactical Simulacra: Off Tune",
    tags: [[Kind.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare], [Version.V2_8, Rarity.Uncommon],
      [EventType.Combat, Rarity.Uncommon]],
    aliases: ["Tactical Simulacra"],
  },
  { name: "Alloy Smelt", tags: [[Kind.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare],
    [Version.V1_0, Rarity.Uncommon], [EventType.Combat, Rarity.Uncommon]] },
  { name: "Echo Hunters", tags: [[Kind.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare],
    [Version.V1_0, Rarity.Uncommon]] },
  {
    name: "Winds of the Past",
    tags: [[Kind.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare], [Version.V2_2, Rarity.Uncommon],
      [EventType.Exploration, Rarity.Uncommon]],
  },
  { name: "Glamour Couture", tags: [[Kind.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare]] },
  { name: "Cubie Derby: Championship", tags: [[Kind.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare],
    [Version.V3_3, Rarity.Uncommon], [EventType.Leisure, Rarity.Uncommon]] },
  { name: "Ragunna Sales Blitz!", tags: [[Kind.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare],
    [Version.V1_4, Rarity.Uncommon]] },
  { name: "Apex Ragunna", tags: [[Kind.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare],
    [Version.V2_1, Rarity.Uncommon], [EventType.Leisure, Rarity.Uncommon]] },
  { name: "Wuthering Exploration", tags: [[Kind.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Rare],
    [Version.V1_0, Rarity.Uncommon], [Version.V1_2, Rarity.Uncommon], [Version.V2_2, Rarity.Uncommon],
    [Version.V2_5, Rarity.Uncommon], [EventType.Exploration, Rarity.Uncommon]] },
  { name: "Persona Sonic", tags: [[Kind.Event, Rarity.Uncommon], [EventType.Limited, Rarity.Uncommon],
    [Version.V3_0, Rarity.Uncommon], [Version.V3_2, Rarity.Uncommon]] },

  { name: "Bountiful Crescendo", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare]] },
  { name: "Ascendant Aces", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V1_4, Rarity.Rare], [EventType.Combat, Rarity.Rare]] },
  {
    name: "Virtual Crisis: Prototype Trials",
    tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare], [Version.V2_2, Rarity.Rare],
      [EventType.Combat, Rarity.Rare]],
    aliases: ["Virtual Crisis"],
  },
  { name: "Tidal Festivities", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V2_3, Rarity.Rare]] },
  { name: "Dances For Spring's Return", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V2_0, Rarity.Rare]] },
  { name: "Full Throttle! Bolt & Blitz!", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V3_1, Rarity.Rare], [EventType.Combat, Rarity.Rare]] },
  { name: "Rein Back! Migration Mayhem!", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V3_1, Rarity.Rare], [EventType.Leisure, Rarity.Rare]] },
  { name: "Where Stars Cascade Down", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V3_1, Rarity.Rare], [EventType.Leisure, Rarity.Rare]] },
  { name: "Herald of New Tides", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare]] },
  {
    name: "Crossworld Sync: Pt. 1",
    tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare], [Version.V3_2, Rarity.Rare]],
    aliases: ["Crossworld Sync"],
  },
  {
    name: "Second Coming of Solaris: Collab Season",
    tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare], [Version.V3_3, Rarity.Rare]],
  },
  {
    name: "Speed up! F.U.E.L. Instrumentality Project!",
    tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare], [Version.V3_2, Rarity.Rare],
      [EventType.Leisure, Rarity.Rare]],
    aliases: ["F.U.E.L."],
  },
  { name: "TERM-X: Outreach", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare]] },
  { name: "Knights of the Wild", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V3_2, Rarity.Rare], [EventType.Combat, Rarity.Rare]] },
  { name: "Marks of the Wild", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V2_6, Rarity.Rare], [EventType.Leisure, Rarity.Rare]] },
  { name: "Moonlit Revelation", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V2_6, Rarity.Rare], [EventType.Login, Rarity.Rare]] },
  { name: "Waking Moon Fishing", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V3_7, Rarity.Rare]] },
  { name: "In Search of Lost Jade", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V3_5, Rarity.Rare]] },
  { name: "Cloud Riders", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare]] },
  { name: "Echo Erase", tags: [[Kind.Event, Rarity.Rare], [EventType.Limited, Rarity.Rare],
    [Version.V3_7, Rarity.Rare], [EventType.Leisure, Rarity.Rare]] },
  {
    name: "Lollo Campaign",
    tags: [
      [Kind.Event, Rarity.Rare],
      [EventType.Limited, Rarity.Rare],
      [Version.V1_1, Rarity.Rare],
      [EventType.Commission, Rarity.Rare],
    ],
  },
  {
    name: "By Moon's Grace",
    tags: [
      [Kind.Music, Rarity.Rare],
      [Kind.Event, Rarity.Rare],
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
    tags: [[Kind.Event, Rarity.Rare, "returnee event"], [EventType.Limited, Rarity.Rare], [Version.V1_2, Rarity.Rare]],
  },

  {
    name: "Pincer Maneuver Warriors I",
    tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic], [EventType.Combat, Rarity.Epic]],
    aliases: ["Pincer Maneuver Warriors"],
  },
  { name: "Doubled Pawns Matrix: Pilot", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_0, Rarity.Epic], [EventType.Combat, Rarity.Epic]] },
  { name: "Lament Recon: Solaris Soldier", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V2_7, Rarity.Epic], [EventType.Roguelike, Rarity.Epic]] },
  { name: "Infinite Battle Simulation", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V1_3, Rarity.Epic], [EventType.Combat, Rarity.Epic]] },
  {
    name: "John Wicktorio: No Debts for Old Men",
    tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic], [Version.V2_0, Rarity.Epic],
      [EventType.Combat, Rarity.Epic]],
    aliases: ["John Wicktorio"],
  },
  { name: "Blade Hunter: Wilderness", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_1, Rarity.Epic], [EventType.Combat, Rarity.Epic]] },
  { name: "Artisan's Search", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_7, Rarity.Epic], [EventType.Combat, Rarity.Epic]] },
  { name: "Overflowing Picture Book", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V2_5, Rarity.Epic], [EventType.Leisure, Rarity.Epic]] },
  { name: "Windrider Project", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V2_6, Rarity.Epic]] },
  { name: "Matrix Reform", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_4, Rarity.Epic], [EventType.Leisure, Rarity.Epic]] },
  { name: "Instant Flashlight", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_4, Rarity.Epic]] },
  { name: "Aced! Combat Mastery Test!", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_3, Rarity.Epic], [EventType.Combat, Rarity.Epic]] },
  { name: "Lollo Express: Promise Delivered", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_3, Rarity.Epic], [EventType.Commission, Rarity.Epic]] },
  { name: "Search for It! Bits of Lahai-Roi", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V2_8, Rarity.Epic], [EventType.Exploration, Rarity.Epic]] },
  { name: "Into the Memory Program!", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_3, Rarity.Epic]] },
  { name: "Veins of the Frostlands", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_1, Rarity.Epic]] },
  { name: "The Strings Remember", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_6, Rarity.Epic], [EventType.Leisure, Rarity.Epic]] },
  { name: "The Flaming Red in Memory", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V3_2, Rarity.Epic]] },
  { name: "Freeze Frame: Action Highlights", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V2_7, Rarity.Epic], [EventType.Combat, Rarity.Epic]] },
  { name: "Gifts of Celestial Light", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [Version.V1_1, Rarity.Epic], [EventType.Login, Rarity.Epic]] },
  { name: "Gifts of Lunar Radiance", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [EventType.Login, Rarity.Epic], [Version.V1_2, Rarity.Epic]] },
  { name: "Gifts of Joyous Tunes", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [EventType.Login, Rarity.Epic], [Version.V2_0, Rarity.Epic]] },
  { name: "Gifts of Soft Snow", tags: [[Kind.Event, Rarity.Epic], [EventType.Limited, Rarity.Epic],
    [EventType.Login, Rarity.Epic], [Version.V3_1, Rarity.Epic]] },
  {
    name: "Signs of a Silent Star",
    tags: [
      [Kind.Event, Rarity.Epic],
      [EventType.Limited, Rarity.Epic],
      [Version.V3_0, Rarity.Epic],
      [EventType.Leisure, Rarity.Epic],
    ],
  },
  {
    name: "Gifts of Grand Celebration",
    tags: [
      [Kind.Event, Rarity.Epic, "anniversary login event"],
      [EventType.Limited, Rarity.Epic],
      [Version.V2_3, Rarity.Epic], [EventType.Login, Rarity.Epic],
    ],
  },

  { name: "Rumbling Hollows", tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V1_0, Rarity.Legendary], [EventType.Combat, Rarity.Legendary]] },
  { name: "Chord Cleansing", tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V3_3, Rarity.Legendary]] },
  { name: "Intensive Training", tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V1_0, Rarity.Legendary]] },
  { name: "Solaris Weather Forecast", tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V1_3, Rarity.Legendary], [EventType.Platforming, Rarity.Legendary]] },
  { name: "Avinoleum Travel Atlas", tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V2_2, Rarity.Legendary], [EventType.Exploration, Rarity.Legendary]] },
  { name: "Beyond the Waves", tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V1_4, Rarity.Legendary], [Version.V2_1, Rarity.Legendary], [Version.V3_3, Rarity.Legendary],
    [Version.V3_7, Rarity.Legendary], [EventType.Commission, Rarity.Legendary]] },
  { name: "Tales from Mt. Firmament", tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V1_1, Rarity.Legendary], [EventType.Exploration, Rarity.Legendary]] },
  { name: "Parade of Stars", tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V1_3, Rarity.Legendary]] },
  { name: "Hunt of Ash and Steel", tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V2_6, Rarity.Legendary], [EventType.Exploration, Rarity.Legendary]] },
  { name: "Traces of Mt. Firmament", tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V1_1, Rarity.Legendary]] },
  { name: "Deep Sea Survey", tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [Version.V2_5, Rarity.Legendary]] },
  { name: "Bountiful Waves", tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary]] },
  {
    name: "Solaris New Voyage Celebration",
    tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
      [EventType.Newcomer, Rarity.Legendary]],
  },
  {
    name: "Do Echoids Dream of Electric Sheep?",
    tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary], [Version.V1_2, Rarity.Legendary],
      [EventType.Combat, Rarity.Legendary]],
  },
  { name: "Whither the Wind", tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary]] },
  { name: "Gifts of Freshers Week", tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary],
    [EventType.Login, Rarity.Legendary], [Version.V3_0, Rarity.Legendary]] },
  {
    name: "Lollo Campaign: Comeback",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_0, Rarity.Legendary],
      [EventType.Commission, Rarity.Legendary],
    ],
  },
  {
    name: "Lollo Campaign: Set Sail",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_2, Rarity.Legendary],
      [EventType.Commission, Rarity.Legendary],
    ],
  },
  {
    name: "Lollo Campaign: Verification",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_4, Rarity.Legendary],
      [EventType.Commission, Rarity.Legendary],
    ],
  },
  {
    name: "Lollo Campaign: Ice Savior",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_7, Rarity.Legendary],
      [EventType.Commission, Rarity.Legendary],
    ],
  },
  {
    name: "Lollo Campaign: Rising Anew",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_8, Rarity.Legendary],
      [EventType.Commission, Rarity.Legendary],
    ],
  },
  {
    name: "Depths of Illusive Realm: Carnival in Slumberland",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V1_2, Rarity.Legendary],
      [EventType.Combat, Rarity.Legendary],
    ],
    aliases: ["Carnival in Slumberland"],
  },
  {
    name: "Fairy Tale's Finale",
    tags: [
      [Kind.Event, Rarity.Legendary, "co-op combat event"],
      [EventType.Limited, Rarity.Legendary],
      [Version.V1_3, Rarity.Legendary],
    ],
    aliases: ["Fairy Tales Finale"],
  },
  {
    name: "Depths of Illusive Realm: Phantasm Amass",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V1_4, Rarity.Legendary],
      [EventType.Combat, Rarity.Legendary],
    ],
    aliases: ["Phantasm Amass"],
  },
  {
    name: "Although Colors Have No Form",
    tags: [
      [Kind.Event, Rarity.Legendary, "co-op challenge event"],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_0, Rarity.Legendary],
      [EventType.Combat, Rarity.Legendary],
    ],
    aliases: ["Although Colours Have No Form"],
  },
  {
    name: "Ragunna Weather Forecast",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_2, Rarity.Legendary],
      [EventType.Platforming, Rarity.Legendary],
    ],
  },
  {
    name: "Septimont Weather Forecast",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_7, Rarity.Legendary],
      [EventType.Platforming, Rarity.Legendary],
    ],
  },
  {
    name: "Virtual Crisis: Frontier Trials",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_4, Rarity.Legendary],
      [EventType.Combat, Rarity.Legendary],
    ],
    aliases: ["Frontier Trials"],
  },
  {
    name: "Second Coming of Solaris: Ultra",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_6, Rarity.Legendary],
      [EventType.Leisure, Rarity.Legendary],
    ],
  },
  {
    name: "Memory Travelogue",
    tags: [
      [Kind.Event, Rarity.Legendary, "anniversary photo event"],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
    ],
  },
  {
    name: "Resounding Waves",
    tags: [
      [Kind.Event, Rarity.Legendary, "anniversary in numbers"],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
    ],
  },
  {
    name: "Capturing Starlight",
    tags: [
      [Kind.Event, Rarity.Legendary, "photo collection event"],
      [EventType.Limited, Rarity.Legendary],
      [Version.V3_0, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Grand Reunion",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Melodic Verses",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Blue Water",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_1, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of the Still Tides",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_2, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Applause",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_4, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Grand Symphony",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_5, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of the Hunt",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_6, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of the Moon Roamer",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_6, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Approaching Dawn",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_7, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Ink Song",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_7, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Amber",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V2_8, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  // 4.0's, as announced (Noisy Pixel, Dec 11), each typed as it says
  {
    name: "Buffalo Gold Rush",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V4_0, Rarity.Legendary],
      [EventType.Exploration, Rarity.Legendary],
    ],
  },
  {
    name: "Mechsuit Prime",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V4_0, Rarity.Legendary],
      [EventType.Combat, Rarity.Legendary],
    ],
  },
  {
    name: "Traces of the Past",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V4_0, Rarity.Legendary],
      [EventType.Leisure, Rarity.Legendary],
    ],
  },
  {
    name: "New Fed, Old Scars",
    tags: [
      [Kind.Event, Rarity.Legendary, "photo collection"],
      [EventType.Limited, Rarity.Legendary],
      [Version.V4_0, Rarity.Legendary],
    ],
  },
  {
    name: "Dream in the Shell",
    tags: [
      [Kind.Event, Rarity.Legendary],
      [EventType.Limited, Rarity.Legendary],
      [Version.V4_0, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary],
    ],
  },
  {
    name: "Gifts of Wilderness",
    tags: [[Kind.Event, Rarity.Legendary], [EventType.Limited, Rarity.Legendary], [Version.V4_0, Rarity.Legendary],
      [EventType.Login, Rarity.Legendary]],
  },

  { name: "Gifts of Gratitude", tags: [[Kind.Event, Rarity.Wuwillion], [EventType.Limited, Rarity.Wuwillion],
    [EventType.Login, Rarity.Wuwillion], [Version.V1_1, Rarity.Wuwillion]] },
];
