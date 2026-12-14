import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// the Exploration Quests (the 3.8 questdata's type 9), a series as one with its parts as aliases; the road
// rebuilding, survey and restoration chores are left out
export const EXPLORATION_QUESTS: Entry[] = [
  {
    thing: Thing.StygianLacrimosa,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.WhenTheForestIsNoLongerDim,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.WePromiseWeDeliverQuest, name: "We Promise, We Deliver",
    base: Rarity.Legendary,
  },
  {
    thing: Thing.HiddenDangersInPeacefulLife,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.ShadowsOfThePast,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.VigilOfEndlessNight,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GloriousLoongSPearl,
    base: Rarity.Legendary,
    aliases: [
      "Glorious Loong's Pearl: The Last Rite",
    ],
  },
  {
    thing: Thing.SilentAsAFallingLeaf,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.PeakOfTheArchShapedRock,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.WhereTheWaterfallsMeet,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.AmongTheShoalsAndIslands,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.BoundaryOfYellowAndWhite,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.ShadowOfTheTowers,
    base: Rarity.Legendary,
    aliases: [
      "Shadow of the Towers: Command Rise", "Shadow of the Towers: Twilight Rise",
      "Shadow of the Towers: Resounding Rise",
    ],
  },
  {
    thing: Thing.WhereWindReturnsToCelestialRealms,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.HymnOfTheSeaOfClouds,
    base: Rarity.Legendary,
    aliases: [
      "Hymn of the Sea of Clouds: Rainbow", "Hymn of the Sea of Clouds: Storm",
    ],
  },
  {
    thing: Thing.ShouldTheShootingStarsBlaze,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.FlamesInTheDeep,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.WhereSkyIsClearAndGloryShines,
    base: Rarity.Legendary,
    aliases: [
      "Where Sky is Clear and Glory Shines: Guardian Tower", "Where Sky is Clear and Glory Shines: Trial Grounds",
    ],
  },
  {
    thing: Thing.WhenTheSkyWatchesUsMeet,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.WhereLightTakesShape,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.No1BikerQuest, name: "No. 1 Biker",
    base: Rarity.Legendary,
    members: [[Thing.No1Biker]],
  },
  {
    thing: Thing.FireItUpRouteConstructor,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.SpacetrekObservatoryQuest, name: "Spacetrek Observatory",
    base: Rarity.Legendary,
    aliases: [
      "Spacetrek Observatory: Foundation Phase", "Spacetrek Observatory: Platform Phase",
      "Spacetrek Observatory: Overwatch Phase", "Advance the Foundation Phase of the Spacetrek Observatory",
      "Advance the Platform Phase of the Spacetrek Observatory",
      "Advance the Overwatch Phase of the Spacetrek Observatory",
    ],
  },
  {
    thing: Thing.TheLostMelody,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.APerfectDayForFlying,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.TheSongOfIceAndSteel,
    base: Rarity.Legendary,
    members: [[Thing.FluxWings]],
  },
  {
    thing: Thing.CodeRedCorehazard,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.UnfrozenHope,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.BrokenDimmrHeart,
    base: Rarity.Legendary,
    aliases: [
      "Broken Dimmr Heart: Finale",
    ],
  },
  {
    thing: Thing.FaithfulHeartTestedAtSkyfall,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.TomorrowIsAsFarAsTheShimmer,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.AutopuppetsInFogVeiledChambers,
    base: Rarity.Legendary,
    members: [[Thing.PagodaPuppet]],
  },
  {
    thing: Thing.DaysWithoutNumber,
    base: Rarity.Legendary,
    members: [[Thing.FoxBeforeTheLanterns]],
  },
  {
    thing: Thing.TalesFromTheCapsuleAshenFox,
    base: Rarity.Legendary,
    members: [[Thing.IllusiveFoxShadow]],
  },
];
