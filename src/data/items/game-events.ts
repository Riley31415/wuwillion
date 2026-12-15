import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const GAME_EVENTS: Entry[] = [
  // the Events menu's Permanent tab (the 3.8 datamine's PermanentSort) and events whose help text calls them
  // permanent; Tactical Hologram and the Peaks of Prestige duels are game modes too
  {
    thing: Thing.FantasiesOfTheThousandGateways,
    base: Rarity.Common,
    aliases: ["Thousand Gateways", "Remnant Crystal"] },
  {
    thing: Thing.PhantasmaDreamland,
    base: Rarity.Common,
    note: "Phrolova park sim",
  },
  {
    thing: Thing.AllOutTowardsThePeaksOfPrestige,
    base: Rarity.Common,
    aliases: ["Peaks of Prestige"],
  },
  { thing: Thing.TacticalHologramGameEvent,
    name: "Tactical Hologram", base: Rarity.Common, note: "boss challenge" },

  {
    thing: Thing.TidalDefenseSimulator,
    base: Rarity.Uncommon,
    note: "tower defense",
  },
  {
    thing: Thing.BannersNeverFall,
    base: Rarity.Uncommon,
    note: "city combat",
  },
  {
    thing: Thing.OldManAndTheWhale, base: Rarity.Uncommon,
    members: [[Thing.ProjectionOceansGift]],
  },
  {
    thing: Thing.DreamingDeep,
    base: Rarity.Uncommon,
    note: "Solaris Film Festival",
  },
  {
    thing: Thing.StrangerThingsInHonami,
    base: Rarity.Uncommon,
  },
  {
    thing: Thing.MingshenNotices,
    base: Rarity.Uncommon,
    note: "cases",
  },

  {
    thing: Thing.TalesOfTheIsles,
    base: Rarity.Rare,
  },
  {
    thing: Thing.CubeCubicNCubie,
    base: Rarity.Rare,
    note: "Second Coming of Solaris",
  },
  {
    thing: Thing.YourSummerWillNeverWither,
    base: Rarity.Rare,
    note: "Ciaccona story",
  },
  {
    thing: Thing.SoarToTheBeat,
    base: Rarity.Rare,
    note: "rhythm",
  },
  {
    thing: Thing.StarBouncing,
    base: Rarity.Rare,
  },
  {
    thing: Thing.LamentReconTacetCrisis,
    base: Rarity.Rare,
    note: "survivor combat",
  },
  {
    thing: Thing.SecondComingOfSolarisUnwrittenDreams,
    base: Rarity.Rare,
    note: "sim",
    aliases: ["Unwritten Dreams"],
  },
  {
    thing: Thing.BloomsForTheShadow,
    base: Rarity.Rare,
    members: [[Thing.FoxShadowAtSunset]],
  },
  {
    thing: Thing.SomniumLabyrinth,
    base: Rarity.Rare,
    note: "Dream Link boss",
    members: [[Thing.ProjectionSomnoireAnchor]],
  },

  {
    thing: Thing.WhispersBetweenStars,
    base: Rarity.Elusive,
    note: "school stories",
    members: [[Thing.MemoriesOfTheStars]],
  },
  {
    thing: Thing.OperationFrontierRenewal,
    base: Rarity.Elusive,
    note: "route rebuild",
  },
  {
    thing: Thing.LahaiRoiPioneers,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.IntoTheLandOfParadox,
    base: Rarity.Elusive,
    note: "expedition",
    members: [[Thing.RadiateIntoTheDepths]],
  },
  {
    thing: Thing.AGlimpseOfXuanfang,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.PastDreamsTracedSeals,
    base: Rarity.Elusive,
    note: "Chrono Traces",
  },
  {
    thing: Thing.PeaksOfPrestigeRekindledDuel,
    base: Rarity.Elusive,
    aliases: ["Rekindled Duel"],
  },
  { thing: Thing.ANewVoyage, base: Rarity.Elusive },
  {
    thing: Thing.NewVoyageGoals,
    base: Rarity.Elusive,
    note: "free 5-star",
  },

  { thing: Thing.NewVoyageLogin, base: Rarity.Elusive },
  { thing: Thing.GiftsOfNewAdventure, base: Rarity.Elusive },
  { thing: Thing.NewVoyageAid, base: Rarity.Elusive },
  { thing: Thing.GiftsOfThawingFrost, base: Rarity.Elusive },
  { thing: Thing.AwakeningJourney, base: Rarity.Elusive, members: [[Thing.FiveStarWeaponSupplyChest]] },
  { thing: Thing.VoyagesBeginning, base: Rarity.Elusive },
  { thing: Thing.HazardRevisited, base: Rarity.Elusive },
  // 4.0's new permanent activity, as announced (Noisy Pixel, Dec 11)
  {
    thing: Thing.SquareUpGameOfFate,
    base: Rarity.Elusive,
    aliases: ["Square Up"],
  },

  { thing: Thing.StartorchForYou, base: Rarity.Wuwillion, note: "free Rover outfit" },

  // limited-time events, launch to 3.8 (the 3.8 text's Activity titles), less the Permanent tab's; a version only
  // where a source confirmed it
  { thing: Thing.CubieDerby, base: Rarity.Common },
  {
    thing: Thing.NextStopNightCity,
    base: Rarity.Common,
    aliases: ["Night City", "Cyberpunk"],
  },
  {
    thing: Thing.StartorchRacing,
    base: Rarity.Common,
    members: [[Thing.FinishLine]], aliases: ["Startorch Racing, Rerun!"] },
  {
    thing: Thing.GildedNightmarket, base: Rarity.Common,
    members: [[Thing.ProjectionOceansGift], [Thing.NightmarketToken]],
  },
  {
    thing: Thing.ItsCarnevaleTime,
    base: Rarity.Common,
    aliases: ["Carnevale"],
  },
  {
    thing: Thing.OverdashClub,
    base: Rarity.Common,
  },

  { thing: Thing.NightCityRoaming, base: Rarity.Uncommon },
  {
    thing: Thing.LahaiRoiBlocks,
    base: Rarity.Uncommon,
  },
  {
    thing: Thing.CubieWars,
    base: Rarity.Uncommon,
  },
  {
    thing: Thing.TacticalSimulacraOffTune,
    base: Rarity.Uncommon,
    aliases: ["Tactical Simulacra II", "Tactical Simulacra III", "Tactical Simulacra"],
  },
  {
    thing: Thing.AlloySmelt,
    base: Rarity.Uncommon, aliases: ["Alloy Smelt II"] },
  { thing: Thing.EchoHunters, base: Rarity.Uncommon },
  {
    thing: Thing.WindsOfThePast,
    base: Rarity.Uncommon,
  },
  { thing: Thing.GlamourCouture, base: Rarity.Uncommon },
  {
    thing: Thing.CubieDerbyChampionship,
    base: Rarity.Uncommon,
  },
  {
    thing: Thing.RagunnaSalesBlitz,
    base: Rarity.Uncommon,
  },
  {
    thing: Thing.ApexRagunna,
    base: Rarity.Uncommon,
  },
  {
    thing: Thing.WutheringExploration,
    base: Rarity.Uncommon,
  },
  {
    thing: Thing.PersonaSonic, base: Rarity.Uncommon,
    members: [
      [Thing.MakotoYuki], [Thing.Joker], [Thing.Aigis], [Thing.Mona], [Thing.Shadow],
      [Thing.SonicTheHedgehogBikeCosmetic],
    ],
  },

  { thing: Thing.BountifulCrescendo, base: Rarity.Rare },
  { thing: Thing.AscendantAces, base: Rarity.Rare },
  {
    thing: Thing.VirtualCrisisPrototypeTrials,
    base: Rarity.Rare,
    aliases: ["Virtual Crisis"],
  },
  { thing: Thing.TidalFestivities, base: Rarity.Rare },
  { thing: Thing.DancesForSpringsReturn, base: Rarity.Rare },
  {
    thing: Thing.FullThrottleBoltAndBlitz,
    base: Rarity.Rare,
  },
  {
    thing: Thing.ReinBackMigrationMayhem,
    base: Rarity.Rare,
  },
  {
    thing: Thing.WhereStarsCascadeDown,
    base: Rarity.Rare,
  },
  { thing: Thing.HeraldOfNewTides, base: Rarity.Rare },
  {
    thing: Thing.CrossworldSyncPt1,
    base: Rarity.Rare,
    aliases: ["Crossworld Sync"],
  },
  {
    thing: Thing.SecondComingOfSolarisCollabSeason, base: Rarity.Rare,
    members: [[Thing.FlowersForYou]],
  },
  {
    thing: Thing.SpeedUpFUELInstrumentalityProject,
    base: Rarity.Rare,
    aliases: ["F.U.E.L."],
  },
  {
    thing: Thing.TERMXOutreach, base: Rarity.Rare,
    members: [[Thing.ReactorShadow], [Thing.ObserversEye]],
  },
  {
    thing: Thing.KnightsOfTheWild,
    base: Rarity.Rare,
  },
  {
    thing: Thing.MarksOfTheWild,
    base: Rarity.Rare,
  },
  {
    thing: Thing.MoonlitRevelation,
    base: Rarity.Rare,
  },
  { thing: Thing.WakingMoonFishing, base: Rarity.Rare },
  { thing: Thing.InSearchOfLostJade, base: Rarity.Rare },
  { thing: Thing.CloudRiders, base: Rarity.Rare },
  { thing: Thing.EchoErase, base: Rarity.Rare },
  {
    thing: Thing.LolloCampaign,
    base: Rarity.Rare,
  },
  {
    thing: Thing.ByMoonsGrace,
    base: Rarity.Rare,
    aliases: ["By Moons Grace"],
  },
  {
    thing: Thing.RepriseOfTides,
    base: Rarity.Rare,
    note: "returnee event",
  },

  {
    thing: Thing.PincerManeuverWarriorsI,
    base: Rarity.Elusive,
    aliases: ["Pincer Maneuver Warriors II", "Pincer Maneuver Warriors III", "Pincer Maneuver Warriors IV",
      "Pincer Maneuver Warriors"],
  },
  {
    thing: Thing.DoubledPawnsMatrixPilot,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.LamentReconSolarisSoldier,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.InfiniteBattleSimulation,
    base: Rarity.Elusive, aliases: ["Infinite Battle Simulation II"] },
  {
    thing: Thing.JohnWicktorioNoDebtsForOldMen,
    base: Rarity.Elusive,
    aliases: ["John Wicktorio"],
  },
  {
    thing: Thing.BladeHunterWilderness,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.ArtisansSearch,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.OverflowingPictureBook,
    base: Rarity.Elusive,
  },
  { thing: Thing.WindriderProject, base: Rarity.Elusive },
  {
    thing: Thing.MatrixReform,
    base: Rarity.Elusive,
  },
  { thing: Thing.InstantFlashlight, base: Rarity.Elusive },
  {
    thing: Thing.AcedCombatMasteryTest,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.LolloExpressPromiseDelivered,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.SearchForItBitsOfLahaiRoi,
    base: Rarity.Elusive,
  },
  { thing: Thing.IntoTheMemoryProgram, base: Rarity.Elusive },
  { thing: Thing.VeinsOfTheFrostlands, base: Rarity.Elusive },
  {
    thing: Thing.TheStringsRemember,
    base: Rarity.Elusive,
  },
  { thing: Thing.TheFlamingRedInMemory, base: Rarity.Elusive },
  {
    thing: Thing.FreezeFrameActionHighlights,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GiftsOfCelestialLight,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GiftsOfLunarRadiance,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GiftsOfJoyousTunes,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GiftsOfSoftSnow,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.SignsOfASilentStar,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GiftsOfGrandCelebration,
    base: Rarity.Elusive,
    note: "anniversary login event",
  },

  {
    thing: Thing.RumblingHollows,
    base: Rarity.Elusive,
  },
  { thing: Thing.ChordCleansing, base: Rarity.Elusive },
  { thing: Thing.IntensiveTraining, base: Rarity.Elusive },
  {
    thing: Thing.SolarisWeatherForecast,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.AvinoleumTravelAtlas,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.BeyondTheWaves,
    base: Rarity.Elusive, aliases: ["Beyond the Waves: Rinascita", "Beyond the Waves: Lahai-Roi",
      "Beyond the Waves: Roya Frostlands"] },
  {
    thing: Thing.TalesFromMtFirmament,
    base: Rarity.Elusive,
  },
  { thing: Thing.ParadeOfStars, base: Rarity.Elusive },
  {
    thing: Thing.HuntOfAshAndSteel,
    base: Rarity.Elusive,
  },
  { thing: Thing.TracesOfMtFirmament, base: Rarity.Elusive },
  { thing: Thing.DeepSeaSurvey, base: Rarity.Elusive },
  {
    thing: Thing.BountifulWaves, base: Rarity.Elusive,
    members: [[Thing.HiyukiCube]],
  },
  {
    thing: Thing.SolarisNewVoyageCelebration,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.DoEchoidsDreamOfElectricSheep,
    base: Rarity.Elusive,
  },
  { thing: Thing.WhitherTheWind, base: Rarity.Elusive },
  {
    thing: Thing.GiftsOfFreshersWeek,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.LolloCampaignComeback,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.LolloCampaignSetSail,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.LolloCampaignVerification,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.LolloCampaignIceSavior,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.LolloCampaignRisingAnew,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.DepthsOfIllusiveRealmCarnivalInSlumberland,
    base: Rarity.Elusive,
    aliases: ["Carnival in Slumberland"],
  },
  {
    thing: Thing.FairyTalesFinale,
    base: Rarity.Elusive,
    note: "co-op combat event",
    aliases: ["Fairy Tales Finale"],
  },
  {
    thing: Thing.DepthsOfIllusiveRealmPhantasmAmass,
    base: Rarity.Elusive,
    aliases: ["Phantasm Amass"],
    members: [
      [Thing.ProjectionFormlessBroadblade], [Thing.ProjectionFormlessSword], [Thing.ProjectionFormlessPistol],
      [Thing.ProjectionFormlessGauntlets], [Thing.ProjectionFormlessRectifier],
    ],
  },
  {
    thing: Thing.AlthoughColorsHaveNoForm,
    base: Rarity.Elusive,
    note: "co-op challenge event",
    aliases: ["Although Colours Have No Form"],
  },
  {
    thing: Thing.RagunnaWeatherForecast,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.SeptimontWeatherForecast,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.VirtualCrisisFrontierTrials,
    base: Rarity.Elusive,
    aliases: ["Frontier Trials"],
  },
  {
    thing: Thing.SecondComingOfSolarisUltra,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.MemoryTravelogue,
    base: Rarity.Elusive,
    note: "anniversary photo event",
  },
  {
    thing: Thing.ResoundingWaves,
    base: Rarity.Elusive,
    note: "anniversary in numbers",
  },
  {
    thing: Thing.CapturingStarlight,
    base: Rarity.Elusive,
    note: "photo collection event",
  },
  {
    thing: Thing.GiftsOfGrandReunion,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GiftsOfMelodicVerses,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GiftsOfBlueWater,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GiftsOfTheStillTides,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GiftsOfApplause,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GiftsOfGrandSymphony,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GiftsOfTheHunt,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GiftsOfTheMoonRoamer,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GiftsOfApproachingDawn,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GiftsOfInkSong,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.GiftsOfAmber,
    base: Rarity.Elusive,
  },
  // 4.0's, as announced (Noisy Pixel, Dec 11), each typed as it says
  {
    thing: Thing.BuffaloGoldRush,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.MechsuitPrime,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.TracesOfThePast,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.NewFedOldScars,
    base: Rarity.Elusive,
    note: "photo collection",
  },
  { thing: Thing.SyncSimulation, base: Rarity.Elusive },
  {
    thing: Thing.NewFederationAnInvitation,
    base: Rarity.Elusive,
    note: "Astrite for the main quest",
  },
  {
    thing: Thing.DreamInTheShell,
    base: Rarity.Elusive,
    members: [[Thing.Silence]],
  },
  {
    thing: Thing.GiftsOfWilderness,
    base: Rarity.Elusive,
  },

  // the store's Moonlit Rings event, and a 3.4 login event (the wiki's event pages)
  {
    thing: Thing.MoonlitPath,
    base: Rarity.Elusive,
    note: "store event",
    members: [[Thing.LittleSavior], [Thing.SingerInDeepspace]],
  },
  {
    thing: Thing.DreamOfAzureSky,
    base: Rarity.Elusive,
    members: [[Thing.SilentArray], [Thing.MornyeCube]],
  },

  {
    thing: Thing.GiftsOfGratitude,
    base: Rarity.Wuwillion,
  },
  // permanent past those the menu shows (the wiki's Events page)
  { thing: Thing.NextStopRinascita, base: Rarity.Rare },
  { thing: Thing.NextStopLahaiRoi, base: Rarity.Rare },
  { thing: Thing.NextStopMengzhou, base: Rarity.Rare },
  { thing: Thing.StarpathsIntertwined, base: Rarity.Elusive },
  // limited events the history pages list (the wiki's Event/History/Version_1 to 3)
  { thing: Thing.GiftsOfBygoneDreams, base: Rarity.Elusive },
  { thing: Thing.LolloCampaignGroundwork, base: Rarity.Elusive },
  { thing: Thing.NewFederationEncounters, base: Rarity.Elusive },
  { thing: Thing.GiftsOfStarpath, base: Rarity.Elusive },
  { thing: Thing.FootprintsOnFrostlands, base: Rarity.Elusive },
  { thing: Thing.DimmrTravelogue, base: Rarity.Elusive },
  { thing: Thing.ShapeOfYesterday, base: Rarity.Elusive },
  { thing: Thing.LetsGoToStartorchAcademy, base: Rarity.Elusive },
  { thing: Thing.UnfrozenTraces, base: Rarity.Elusive },
  { thing: Thing.LolloCampaignImplementation, base: Rarity.Elusive },
  { thing: Thing.GiftsOfSolsworn, base: Rarity.Elusive },
  { thing: Thing.EndstateMatrixDoomsdayCycle, base: Rarity.Elusive },
  { thing: Thing.DimmrTraces, base: Rarity.Elusive },
  { thing: Thing.GiftsOfStarlight, base: Rarity.Elusive },
  { thing: Thing.DepthsOfIllusiveRealmDreamchasers, base: Rarity.Elusive },
  { thing: Thing.GiftsOfDreamchasers, base: Rarity.Elusive },
  { thing: Thing.SweetdreamTuning, base: Rarity.Elusive },
  { thing: Thing.GiftsOfAftertune, base: Rarity.Elusive },
  { thing: Thing.RecapturedActionHighlights, base: Rarity.Elusive },
  { thing: Thing.VirtualCrisisQuadrantTrials, base: Rarity.Elusive },
  { thing: Thing.LolloCampaignNewJourney, base: Rarity.Elusive },
  { thing: Thing.EndstateMatrixAdversityVanguard, base: Rarity.Elusive },
  { thing: Thing.RinascitaEchoFiesta, base: Rarity.Elusive },
  { thing: Thing.TidalPhotography, base: Rarity.Elusive },
  { thing: Thing.TheEvergloriousSummit, base: Rarity.Elusive },
  { thing: Thing.WhereStarsSlumber, base: Rarity.Elusive },
  { thing: Thing.WithYouUnderTheMoon, base: Rarity.Elusive },
  { thing: Thing.TracesOfTides, base: Rarity.Elusive },
  { thing: Thing.AcropolisDocumentarian, base: Rarity.Elusive },
  { thing: Thing.PHROGAMES, base: Rarity.Elusive },
  { thing: Thing.WrapUpYourWorkdayWithZani, base: Rarity.Elusive },
  { thing: Thing.CelebrationAftertunes, base: Rarity.Elusive },
  { thing: Thing.BackToSolaris, base: Rarity.Elusive },
  { thing: Thing.AmidstTheStars, base: Rarity.Elusive },
  { thing: Thing.ConvergingPathsTheMoonChasingFestivalPreparation, base: Rarity.Elusive },
  { thing: Thing.CubieDerbyWarmup, base: Rarity.Elusive },
  { thing: Thing.DepthsOfIllusiveRealmDreamsAblazeInDarkness, base: Rarity.Elusive },
  { thing: Thing.EchoesOfReciprocalTides, base: Rarity.Elusive },
  { thing: Thing.GiftsOfFleetingDreams, base: Rarity.Elusive },
  { thing: Thing.GiftsOfSeaBreeze, base: Rarity.Elusive },
  { thing: Thing.PrintsOfPlateaus, base: Rarity.Elusive },
  { thing: Thing.SanguisPlateausTravelAtlas, base: Rarity.Elusive },
  { thing: Thing.TillWeMeetAgainRinascita, base: Rarity.Elusive },
  { thing: Thing.UncoveringPastHeroes, base: Rarity.Elusive },
  { thing: Thing.WhispersOfTheWaves, base: Rarity.Elusive },
  { thing: Thing.TheGreatAgonGiftsOfGrandOpening, base: Rarity.Elusive },
];
