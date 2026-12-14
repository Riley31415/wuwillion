import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// the EPs and OST albums, in the Song group: each owns its songs (the 3.8 Phonograph's tracks)
export const ALBUMS: Entry[] = [
  {
    thing: Thing.SimulacrumOfTheHeart,
    base: Rarity.Legendary,
  },
  { thing: Thing.AtDreamsEdgeAlbum, name: "At Dream's Edge", base: Rarity.Legendary },
  {
    thing: Thing.TheKingOfWaywardSoulsSelfProclaimedButDestined,
    base: Rarity.Common,
    aliases: ["The King of Wayward Souls"],
  },
  { thing: Thing.GrandFeastDaydream, base: Rarity.Common },
  {
    thing: Thing.WakingOfAWorld, base: Rarity.Common,
    members: [[Thing.AMillionPossibilities], [Thing.ByMoonsGraceSong], [Thing.SavingLight]],
  },
  { thing: Thing.AnUnfinishedSong, base: Rarity.Common },
  {
    thing: Thing.ThawingFates,
    base: Rarity.Common,
    aliases: ["Thawing Fates EP"],
  },
  { thing: Thing.Everflow, base: Rarity.Common, aliases: ["Everyflow"] },
  {
    thing: Thing.ToTheNewWorld,
    base: Rarity.Common,
    members: [
      [Thing.DaybreakArises], [Thing.DaybreakDescends], [Thing.LiftedCloudsOfEons], [Thing.SavingLight],
      [Thing.BustlingStreets], [Thing.ChaseTheMoon], [Thing.MourningAixsDance],
    ],
  },
  {
    thing: Thing.OffWork,
    base: Rarity.Rare,
    aliases: ["OFF WORK"],
  },
  {
    thing: Thing.ElusiveSeas,
    base: Rarity.Rare,
  },
  { thing: Thing.LulalaLululala, base: Rarity.Uncommon },
  {
    thing: Thing.EversingingSong,
    base: Rarity.Rare,
  },
  {
    thing: Thing.RequiemOfTheBeyond,
    base: Rarity.Rare,
  },
  {
    thing: Thing.UnwaveringStartorch,
    base: Rarity.Rare,
  },
  {
    thing: Thing.Dawnbreaker,
    base: Rarity.Rare,
  },
  {
    thing: Thing.IntoTheDepths,
    base: Rarity.Rare,
    members: [
      [Thing.SongOfKURoro], [Thing.WhenTheCamelliaBleeds], [Thing.AstrumUnicum],
    ],
  },
  { thing: Thing.DaydreamLullaby, base: Rarity.Rare, members: [[Thing.DaybreakArises], [Thing.MourningAixsDance]] },
  {
    thing: Thing.Ego,
    base: Rarity.Rare,
    members: [
      [Thing.WhenTheCamelliaBleeds],
    ],
  },
  { thing: Thing.DuplicitousTower, base: Rarity.Rare, members: [[Thing.MoonlitSolitude], [Thing.WithGloryIShallFall]] },
  {
    thing: Thing.SleeplessJubilation,
    base: Rarity.Rare,
    members: [
      [Thing.EveryDayACarnival],
    ],
  },
  { thing: Thing.MidnightEnchantment, base: Rarity.Rare },
  { thing: Thing.SunChasersPath, base: Rarity.Rare },
  {
    thing: Thing.DawnBreaks,
    base: Rarity.Rare,
    members: [
      [Thing.ChasingDaylight],
    ],
  },
  {
    thing: Thing.SheWhoDefiesAllMeasures,
    base: Rarity.Rare,
    members: [
      [Thing.EternityInABreath],
    ],
  },
  { thing: Thing.GloryInRevelry, base: Rarity.Rare },
  { thing: Thing.DreamsOfTheDeep, base: Rarity.Rare },
  {
    thing: Thing.DawnOverTheRuins,
    base: Rarity.Rare,
    members: [
      [Thing.LingeringSummerLight],
    ],
  },
  { thing: Thing.SecondSunrise, base: Rarity.Rare },
  { thing: Thing.NeoTide, base: Rarity.Rare },
  { thing: Thing.FleetSnowfluff, base: Rarity.Rare },
  {
    thing: Thing.FlyTowardSpring,
    base: Rarity.Rare,
    members: [
      [Thing.ASmallMiracle],
    ],
  },
  {
    thing: Thing.TheNightTheStarsLeftNoTrail,
    base: Rarity.Rare,
    members: [
      [Thing.VernalDaysDreamedByTheStar],
    ],
  },
  {
    thing: Thing.BeneathFrostlandsTheStartorchBurns,
    base: Rarity.Rare,
    members: [
      [Thing.VentureIntoTheUnknown], [Thing.Starfaring],
    ],
  },
  {
    thing: Thing.OdeToHsinAndMoon,
    base: Rarity.Rare,
    members: [
      [Thing.OdeToHsinAndMoonEndlessYearning], [Thing.OdeToHsinAndMoonWhitherAway],
    ],
  },
  { thing: Thing.SongsForTheWakingMoon, base: Rarity.Rare },
  { thing: Thing.OathsUnbent, base: Rarity.Rare },
  { thing: Thing.MyriadNotesEverNew, base: Rarity.Rare },

  {
    thing: Thing.StarsIntertwinedMusicCollectionVol1,
    base: Rarity.Legendary,
    aliases: ["Stars Intertwined Vol.1"],
    members: [
      [Thing.TheBeginningOfOurStory],
    ],
  },
  {
    thing: Thing.UnendingVerses,
    base: Rarity.Legendary,
    members: [
      [Thing.MoonlitSolitude],
    ],
  },
  {
    thing: Thing.StarsIntertwinedMusicCollectionVol4,
    base: Rarity.Legendary,
    aliases: ["Stars Intertwined Vol.4"],
  },
  { thing: Thing.AfterSchoolHours, base: Rarity.Legendary },
  { thing: Thing.AnUntitledLongPoem, base: Rarity.Legendary },
  {
    thing: Thing.StarsIntertwinedMusicSelectionVol2,
    base: Rarity.Legendary,
    aliases: ["Stars Intertwined Vol.2", "Stars Intertwined Music Collection, Vol.2"],
  },
  { thing: Thing.MelodicVerses, base: Rarity.Legendary },
  { thing: Thing.TravelerOverTheMountains, base: Rarity.Legendary },
  { thing: Thing.GildedExpectations, base: Rarity.Legendary },
  { thing: Thing.UntilTheSnowSettles, base: Rarity.Legendary },
  { thing: Thing.BeneathTheStarsOfTheOldNight, base: Rarity.Legendary },
  {
    thing: Thing.StarsIntertwinedMusicCollectionVol3,
    base: Rarity.Legendary,
    aliases: ["Stars Intertwined Vol.3"],
  },
  {
    thing: Thing.FlowersInADream,
    base: Rarity.Legendary,
    members: [
      [Thing.JUSTWITHYOUAfterSchoolWithYou],
    ],
  },
  { thing: Thing.LullabyInTheShell, base: Rarity.Legendary },
  { thing: Thing.TracesOfTheTranscendent, base: Rarity.Legendary },
  { thing: Thing.Eisodus, base: Rarity.Legendary },
  { thing: Thing.InTheWind, base: Rarity.Legendary },
  { thing: Thing.OutsideTheMountain, base: Rarity.Legendary },
  {
    thing: Thing.EchoesOfMelodiesVol3,
    base: Rarity.Rare,
    members: [
      [Thing.OneMoreWish], [Thing.CatchMeIfYouCan], [Thing.UnwrittenInTheStars], [Thing.DeadlineDisco],
      [Thing.Dasvidaniya], [Thing.DecensusAdNihilum], [Thing.ThawingLight], [Thing.LGht], [Thing.Replay],
      [Thing.TurningAround], [Thing.BrandNewSky],
    ],
  },
  {
    thing: Thing.EchoesOfMelodiesVol4,
    base: Rarity.Rare,
    members: [
      [Thing.NoOneToldMe],
    ],
  },
  {
    thing: Thing.ThousandIslandAftertune,
    base: Rarity.Rare,
    members: [
      [Thing.DaisyCrown], [Thing.AgainstTheTide], [Thing.RunningForYourLife], [Thing.ONE],
    ],
  },
  {
    thing: Thing.ThroughTheSilentVeil,
    base: Rarity.Rare,
    members: [
      [Thing.DancingThroughFantasies],
    ],
  },
];
