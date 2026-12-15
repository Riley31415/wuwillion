import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// the Exploration Quests (the 3.8 questdata's type 9), a series as one with its parts as aliases; the road
// rebuilding, survey and restoration chores are left out
export const EXPLORATION_QUESTS: Entry[] = [
  {
    thing: Thing.StygianLacrimosa,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.WhenTheForestIsNoLongerDim,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.WePromiseWeDeliverQuest, name: "We Promise, We Deliver",
    base: Rarity.Elusive,
  },
  {
    thing: Thing.HiddenDangersInPeacefulLife,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.ShadowsOfThePast,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.VigilOfEndlessNight,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GloriousLoongSPearl,
    base: Rarity.Elusive,
    aliases: [
      "Glorious Loong's Pearl: The Last Rite",
    ],
  },
  {
    thing: Thing.SilentAsAFallingLeaf,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.PeakOfTheArchShapedRock,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.WhereTheWaterfallsMeet,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.AmongTheShoalsAndIslands,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.BoundaryOfYellowAndWhite,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.ShadowOfTheTowers,
    base: Rarity.Elusive,
    aliases: [
      "Shadow of the Towers: Command Rise", "Shadow of the Towers: Twilight Rise",
      "Shadow of the Towers: Resounding Rise",
    ],
  },
  {
    thing: Thing.WhereWindReturnsToCelestialRealms,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.HymnOfTheSeaOfClouds,
    base: Rarity.Elusive,
    aliases: [
      "Hymn of the Sea of Clouds: Rainbow", "Hymn of the Sea of Clouds: Storm",
    ],
  },
  {
    thing: Thing.ShouldTheShootingStarsBlaze,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.FlamesInTheDeep,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.WhereSkyIsClearAndGloryShines,
    base: Rarity.Elusive,
    aliases: [
      "Where Sky is Clear and Glory Shines: Guardian Tower", "Where Sky is Clear and Glory Shines: Trial Grounds",
    ],
  },
  {
    thing: Thing.WhenTheSkyWatchesUsMeet,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.WhereLightTakesShape,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.No1BikerQuest, name: "No. 1 Biker",
    base: Rarity.Elusive,
    members: [[Thing.No1Biker]],
  },
  {
    thing: Thing.FireItUpRouteConstructor,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.SpacetrekObservatoryQuest, name: "Spacetrek Observatory",
    base: Rarity.Elusive,
    aliases: [
      "Spacetrek Observatory: Foundation Phase", "Spacetrek Observatory: Platform Phase",
      "Spacetrek Observatory: Overwatch Phase", "Advance the Foundation Phase of the Spacetrek Observatory",
      "Advance the Platform Phase of the Spacetrek Observatory",
      "Advance the Overwatch Phase of the Spacetrek Observatory",
    ],
  },
  {
    thing: Thing.TheLostMelody,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.APerfectDayForFlying,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.TheSongOfIceAndSteel,
    base: Rarity.Elusive,
    members: [[Thing.FluxWings]],
  },
  {
    thing: Thing.CodeRedCorehazard,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.UnfrozenHope,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.BrokenDimmrHeart,
    base: Rarity.Elusive,
    aliases: [
      "Broken Dimmr Heart: Finale",
    ],
  },
  {
    thing: Thing.FaithfulHeartTestedAtSkyfall,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.TomorrowIsAsFarAsTheShimmer,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.AutopuppetsInFogVeiledChambers,
    base: Rarity.Elusive,
    members: [[Thing.PagodaPuppet]],
  },
  {
    thing: Thing.DaysWithoutNumber,
    base: Rarity.Elusive,
    members: [[Thing.FoxBeforeTheLanterns]],
  },
  {
    thing: Thing.TalesFromTheCapsuleAshenFox,
    base: Rarity.Elusive,
    members: [[Thing.IllusiveFoxShadow]],
  },
];
