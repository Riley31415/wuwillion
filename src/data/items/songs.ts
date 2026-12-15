import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const SONGS: Entry[] = [
  {
    thing: Thing.ByMoonsGraceSong,
    name: "By Moon's Grace",
    base: Rarity.Rare,
    note: "Album: Waking of a World",
    aliases: ["By Moons Grace"],
  },
  {
    thing: Thing.ThawOfEons,
    base: Rarity.Rare,
    note: "the 1.1 theme, and its OST album",
    members: [
      [Thing.Ch1Act7ThawOfEons], [Thing.LonelinessInResonantChamber],
    ],
  },
  {
    thing: Thing.ToTheShoresEnd,
    base: Rarity.Rare,
    note: "the 1.3 theme, and its OST mini album",
    members: [
      [Thing.Ch1Act8ToTheShoresEnd],
    ],
  },
  { thing: Thing.DaisyCrown, base: Rarity.Common, note: "Album: Thousand Island Aftertune" },
  { thing: Thing.SavingLight, base: Rarity.Common, note: "Album: To the New World" },
  { thing: Thing.AgainstTheTide, base: Rarity.Common, note: "Album: Thousand Island Aftertune" },

  {
    thing: Thing.DancingThroughFantasies,
    base: Rarity.Rare,
    note: "Album: Through the Silent Veil",
  },
  {
    thing: Thing.AMillionPossibilities,
    base: Rarity.Rare,
    note: "Album: Waking of a World",
  },
  {
    thing: Thing.CiacconasSong,
    base: Rarity.Common,
    note: "Ciaccona's 2.3 song, and its EP",
    members: [[Thing.WhisperedWhimsOfTheWind]],
  },
  {
    thing: Thing.RunningForYourLife,
    base: Rarity.Rare,
    note: "Album: Thousand Island Aftertune",
  },
  {
    thing: Thing.OneMoreWish,
    base: Rarity.Rare,
    note: "Album: Echoes of Melodies Vol. 3",
  },
  {
    thing: Thing.SlashingBloom,
    base: Rarity.Rare,
    note: "Single: Chisa's EP2.8 song (by KOKO)",
    aliases: ["Kirisaku"],
  },
  {
    thing: Thing.Seishuku,
    base: Rarity.Rare,
    note: "Single: the 2nd Anniversary Fes. commemorative theme",
    aliases: ["Seishuku (2nd Anniversary Fes. Commemorative Theme)"],
  },
  {
    thing: Thing.DaybreakArises,
    base: Rarity.Rare,
    note: "Album: To the New World",
  },
  {
    thing: Thing.EveryDayACarnival,
    base: Rarity.Rare,
    note: "Album: Sleepless Jubilation",
  },
  {
    thing: Thing.WhisperedWhimsOfTheWind,
    base: Rarity.Rare,
    note: "Album: Ciaccona's Song",
  },
  {
    thing: Thing.LingeringSummerLight,
    base: Rarity.Rare,
    note: "Album: Dawn over the Ruins",
  },

  { thing: Thing.ONE, base: Rarity.Rare, note: "Album: Thousand Island Aftertune" },
  { thing: Thing.TheresNoMoonlightThisNight, base: Rarity.Rare, note: "Single: Iuno's EP2.6 song" },
  {
    thing: Thing.WhereTheBladeNeverSleeps,
    base: Rarity.Rare,
    note: "Single (Oct 2025): raygum.com/releases/78A76CW2wIYl",
  },
  { thing: Thing.ToTheFinale, base: Rarity.Rare, note: "Single: the 2.6 story trailer's song (by FORTS)" },
  { thing: Thing.EndlessPulse, base: Rarity.Rare, note: "Single: Augusta's EP2.6 song" },
  { thing: Thing.EverflowingWithYou, base: Rarity.Rare, note: "Single: the 1st Anniversary Special Orchestra" },
  { thing: Thing.BeautifulTomorrow, base: Rarity.Rare, note: "Single (Oct 2025): vgmdb.net/album/153834" },
  { thing: Thing.CatchMeIfYouCan, base: Rarity.Rare, note: "Album: Echoes of Melodies Vol. 3" },
  { thing: Thing.UnwrittenInTheStars, base: Rarity.Rare, note: "Album: Echoes of Melodies Vol. 3" },
  {
    thing: Thing.AphelionGalbrenasLullaby,
    base: Rarity.Rare,
    note: "Single: Galbrena's song (by crywolf)",
    aliases: ["Aphelion"],
  },
  { thing: Thing.DeadlineDisco, base: Rarity.Rare, note: "Album: Echoes of Melodies Vol. 3" },
  { thing: Thing.HsinsWish, base: Rarity.Rare, note: "Single: Hsin's song" },
  { thing: Thing.SongOfKURoro, base: Rarity.Rare, note: "Album: Into the Depths" },
  { thing: Thing.MoonlitSolitude, base: Rarity.Rare, note: "Album: Unending Verses" },
  {
    thing: Thing.LiftedCloudsOfEons,
    base: Rarity.Rare,
    note: "Album: To the New World",
  },
  { thing: Thing.BustlingStreets, base: Rarity.Rare, note: "Album: To the New World" },
  { thing: Thing.ChaseTheMoon, base: Rarity.Rare, note: "Album: To the New World" },
  {
    thing: Thing.LonelinessInResonantChamber,
    base: Rarity.Rare,
    note: "Album: Thaw of Eons",
  },
  { thing: Thing.AstrumUnicum, base: Rarity.Rare, note: "Album: Into the Depths" },
  {
    thing: Thing.DaybreakDescends,
    base: Rarity.Rare,
    note: "Album: To the New World",
  },
  {
    thing: Thing.WithGloryIShallFall,
    base: Rarity.Rare,
    note: "Album: Duplicitous Tower",
  },
  { thing: Thing.ChasingDaylight, base: Rarity.Rare, note: "Album: Dawn Breaks" },
  { thing: Thing.ASmallMiracle, base: Rarity.Rare, note: "Album: Fly Toward Spring" },
  {
    thing: Thing.VernalDaysDreamedByTheStar,
    base: Rarity.Rare,
    note: "Album: The Night the Stars Left No Trail",
  },
  {
    thing: Thing.VentureIntoTheUnknown,
    base: Rarity.Rare,
    note: "Album: Beneath Frostlands, the Startorch Burns",
  },
  {
    thing: Thing.OdeToHsinAndMoonEndlessYearning,
    base: Rarity.Rare,
    note: "Album: Ode to Hsin and Moon",
  },
  {
    thing: Thing.OdeToHsinAndMoonWhitherAway,
    base: Rarity.Rare,
    note: "Album: Ode to Hsin and Moon",
  },
  { thing: Thing.Dasvidaniya, base: Rarity.Legendary, note: "Album: Echoes of Melodies Vol. 3" },
  { thing: Thing.DecensusAdNihilum, base: Rarity.Legendary, note: "Album: Echoes of Melodies Vol. 3" },
  { thing: Thing.ThawingLight, base: Rarity.Legendary, note: "Album: Echoes of Melodies Vol. 3" },
  { thing: Thing.LGht, base: Rarity.Legendary, note: "Album: Echoes of Melodies Vol. 3", aliases: ["Light"] },
  { thing: Thing.JUSTWITHYOUAfterSchoolWithYou, base: Rarity.Legendary, note: "Album: Flowers in a Dream" },
  { thing: Thing.LilyGrace, base: Rarity.Legendary, note: "Single: Lily's song" },
  { thing: Thing.Replay, base: Rarity.Legendary, note: "Album: Echoes of Melodies Vol. 3" },
  { thing: Thing.TurningAround, base: Rarity.Legendary, note: "Album: Echoes of Melodies Vol. 3" },
  { thing: Thing.BrandNewSky, base: Rarity.Legendary, note: "Album: Echoes of Melodies Vol. 3" },
  { thing: Thing.NoOneToldMe, base: Rarity.Legendary, note: "Album: Echoes of Melodies Vol. 4" },
  { thing: Thing.WhenSpringReturns, base: Rarity.Legendary, note: "Single: Suisui's EP3.5 song" },
  {
    thing: Thing.TheBeginningOfOurStory,
    base: Rarity.Legendary,
    note: "Album: Stars Intertwined Music Collection, Vol.1",
  },
  { thing: Thing.WhenTheCamelliaBleeds, base: Rarity.Legendary, note: "Album: Ego" },
  {
    thing: Thing.EternityInABreath,
    base: Rarity.Legendary,
    note: "Album: She Who Defies All Measures",
  },
  {
    thing: Thing.Starfaring,
    base: Rarity.Legendary,
    note: "Album: Beneath Frostlands, the Startorch Burns",
  },

  { thing: Thing.FleetSnowfluffsPracticeTime, base: Rarity.Legendary, note: "Trailer: Fleet Snowfluff's 3.1 Memories" },

  {
    thing: Thing.MourningAixsDance,
    base: Rarity.Wuwillion,
    note: "Album: To the New World",
  },

  // the Expedition Motorbike's Heart Radio Channel (3.0 on): the collabs' licensed songs, unlocked in their events
  // and kept in the Archive of Melodies too
  {
    thing: Thing.IReallyWantToStayAtYourHouse,
    base: Rarity.Uncommon,
    note: "Cyberpunk: Edgerunners (by Rosa Walton)",
    aliases: ["I Really Want to Stay", "Stay at Your House"],
  },
  {
    thing: Thing.LastSurprise,
    base: Rarity.Uncommon,
    note: "Game: Persona 5 Royal",
  },
  {
    thing: Thing.LifeWillChange,
    base: Rarity.Rare,
    note: "Game: Persona 5 Royal",
  },
  {
    thing: Thing.RiversInTheDesert,
    base: Rarity.Rare,
    note: "Game: Persona 5 Royal",
  },
  {
    thing: Thing.BeneathTheMask,
    base: Rarity.Rare,
    note: "Game: Persona 5 Royal",
  },
  {
    thing: Thing.Undefeatable,
    base: Rarity.Rare,
    note: "Game: Sonic Frontiers",
  },
  {
    thing: Thing.ColorYourNight,
    base: Rarity.Rare,
    note: "Game: Persona 3 Reload",
  },
  {
    thing: Thing.FullMoonFullLife,
    base: Rarity.Legendary,
    note: "Game: Persona 3 Reload",
  },
  {
    thing: Thing.HoshiToBokuraTo,
    base: Rarity.Legendary,
    note: "Game: Persona 5 Royal",
    aliases: ["Hoshi to Bokura"],
  },
  {
    thing: Thing.FindYourFlame,
    base: Rarity.Legendary,
    note: "Game: Sonic X Shadow Generations (Shadow's theme)",
  },
  { thing: Thing.LiondancingLingyangsTheme, base: Rarity.Legendary, note: "single", aliases: ["Liondancing"] },
];
