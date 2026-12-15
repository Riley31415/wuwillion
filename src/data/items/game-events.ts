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
    base: Rarity.Legendary,
    note: "school stories",
    members: [[Thing.MemoriesOfTheStars]],
  },
  {
    thing: Thing.OperationFrontierRenewal,
    base: Rarity.Legendary,
    note: "route rebuild",
  },
  {
    thing: Thing.LahaiRoiPioneers,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.IntoTheLandOfParadox,
    base: Rarity.Legendary,
    note: "expedition",
    members: [[Thing.RadiateIntoTheDepths]],
  },
  {
    thing: Thing.AGlimpseOfXuanfang,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.PastDreamsTracedSeals,
    base: Rarity.Legendary,
    note: "Chrono Traces",
  },
  {
    thing: Thing.PeaksOfPrestigeRekindledDuel,
    base: Rarity.Legendary,
    aliases: ["Rekindled Duel"],
  },
  { thing: Thing.ANewVoyage, base: Rarity.Legendary },
  {
    thing: Thing.NewVoyageGoals,
    base: Rarity.Legendary,
    note: "free 5-star",
  },

  { thing: Thing.NewVoyageLogin, base: Rarity.Legendary },
  { thing: Thing.GiftsOfNewAdventure, base: Rarity.Legendary },
  { thing: Thing.NewVoyageAid, base: Rarity.Legendary },
  { thing: Thing.GiftsOfThawingFrost, base: Rarity.Legendary },
  { thing: Thing.AwakeningJourney, base: Rarity.Legendary, members: [[Thing.FiveStarWeaponSupplyChest]] },
  { thing: Thing.VoyagesBeginning, base: Rarity.Legendary },
  { thing: Thing.HazardRevisited, base: Rarity.Legendary },
  // 4.0's new permanent activity, as announced (Noisy Pixel, Dec 11)
  {
    thing: Thing.SquareUpGameOfFate,
    base: Rarity.Legendary,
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
    base: Rarity.Legendary,
    aliases: ["Pincer Maneuver Warriors II", "Pincer Maneuver Warriors III", "Pincer Maneuver Warriors IV",
      "Pincer Maneuver Warriors"],
  },
  {
    thing: Thing.DoubledPawnsMatrixPilot,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.LamentReconSolarisSoldier,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.InfiniteBattleSimulation,
    base: Rarity.Legendary, aliases: ["Infinite Battle Simulation II"] },
  {
    thing: Thing.JohnWicktorioNoDebtsForOldMen,
    base: Rarity.Legendary,
    aliases: ["John Wicktorio"],
  },
  {
    thing: Thing.BladeHunterWilderness,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.ArtisansSearch,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.OverflowingPictureBook,
    base: Rarity.Legendary,
  },
  { thing: Thing.WindriderProject, base: Rarity.Legendary },
  {
    thing: Thing.MatrixReform,
    base: Rarity.Legendary,
  },
  { thing: Thing.InstantFlashlight, base: Rarity.Legendary },
  {
    thing: Thing.AcedCombatMasteryTest,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.LolloExpressPromiseDelivered,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.SearchForItBitsOfLahaiRoi,
    base: Rarity.Legendary,
  },
  { thing: Thing.IntoTheMemoryProgram, base: Rarity.Legendary },
  { thing: Thing.VeinsOfTheFrostlands, base: Rarity.Legendary },
  {
    thing: Thing.TheStringsRemember,
    base: Rarity.Legendary,
  },
  { thing: Thing.TheFlamingRedInMemory, base: Rarity.Legendary },
  {
    thing: Thing.FreezeFrameActionHighlights,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GiftsOfCelestialLight,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GiftsOfLunarRadiance,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GiftsOfJoyousTunes,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GiftsOfSoftSnow,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.SignsOfASilentStar,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GiftsOfGrandCelebration,
    base: Rarity.Legendary,
    note: "anniversary login event",
  },

  {
    thing: Thing.RumblingHollows,
    base: Rarity.Legendary,
  },
  { thing: Thing.ChordCleansing, base: Rarity.Legendary },
  { thing: Thing.IntensiveTraining, base: Rarity.Legendary },
  {
    thing: Thing.SolarisWeatherForecast,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.AvinoleumTravelAtlas,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.BeyondTheWaves,
    base: Rarity.Legendary, aliases: ["Beyond the Waves: Rinascita", "Beyond the Waves: Lahai-Roi",
      "Beyond the Waves: Roya Frostlands"] },
  {
    thing: Thing.TalesFromMtFirmament,
    base: Rarity.Legendary,
  },
  { thing: Thing.ParadeOfStars, base: Rarity.Legendary },
  {
    thing: Thing.HuntOfAshAndSteel,
    base: Rarity.Legendary,
  },
  { thing: Thing.TracesOfMtFirmament, base: Rarity.Legendary },
  { thing: Thing.DeepSeaSurvey, base: Rarity.Legendary },
  {
    thing: Thing.BountifulWaves, base: Rarity.Legendary,
    members: [[Thing.HiyukiCube]],
  },
  {
    thing: Thing.SolarisNewVoyageCelebration,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.DoEchoidsDreamOfElectricSheep,
    base: Rarity.Legendary,
  },
  { thing: Thing.WhitherTheWind, base: Rarity.Legendary },
  {
    thing: Thing.GiftsOfFreshersWeek,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.LolloCampaignComeback,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.LolloCampaignSetSail,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.LolloCampaignVerification,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.LolloCampaignIceSavior,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.LolloCampaignRisingAnew,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.DepthsOfIllusiveRealmCarnivalInSlumberland,
    base: Rarity.Legendary,
    aliases: ["Carnival in Slumberland"],
  },
  {
    thing: Thing.FairyTalesFinale,
    base: Rarity.Legendary,
    note: "co-op combat event",
    aliases: ["Fairy Tales Finale"],
  },
  {
    thing: Thing.DepthsOfIllusiveRealmPhantasmAmass,
    base: Rarity.Legendary,
    aliases: ["Phantasm Amass"],
    members: [
      [Thing.ProjectionFormlessBroadblade], [Thing.ProjectionFormlessSword], [Thing.ProjectionFormlessPistol],
      [Thing.ProjectionFormlessGauntlets], [Thing.ProjectionFormlessRectifier],
    ],
  },
  {
    thing: Thing.AlthoughColorsHaveNoForm,
    base: Rarity.Legendary,
    note: "co-op challenge event",
    aliases: ["Although Colours Have No Form"],
  },
  {
    thing: Thing.RagunnaWeatherForecast,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.SeptimontWeatherForecast,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.VirtualCrisisFrontierTrials,
    base: Rarity.Legendary,
    aliases: ["Frontier Trials"],
  },
  {
    thing: Thing.SecondComingOfSolarisUltra,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.MemoryTravelogue,
    base: Rarity.Legendary,
    note: "anniversary photo event",
  },
  {
    thing: Thing.ResoundingWaves,
    base: Rarity.Legendary,
    note: "anniversary in numbers",
  },
  {
    thing: Thing.CapturingStarlight,
    base: Rarity.Legendary,
    note: "photo collection event",
  },
  {
    thing: Thing.GiftsOfGrandReunion,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GiftsOfMelodicVerses,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GiftsOfBlueWater,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GiftsOfTheStillTides,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GiftsOfApplause,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GiftsOfGrandSymphony,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GiftsOfTheHunt,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GiftsOfTheMoonRoamer,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GiftsOfApproachingDawn,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GiftsOfInkSong,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.GiftsOfAmber,
    base: Rarity.Legendary,
  },
  // 4.0's, as announced (Noisy Pixel, Dec 11), each typed as it says
  {
    thing: Thing.BuffaloGoldRush,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.MechsuitPrime,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.TracesOfThePast,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.NewFedOldScars,
    base: Rarity.Legendary,
    note: "photo collection",
  },
  { thing: Thing.SyncSimulation, base: Rarity.Legendary },
  {
    thing: Thing.NewFederationAnInvitation,
    base: Rarity.Legendary,
    note: "Astrite for the main quest",
  },
  {
    thing: Thing.DreamInTheShell,
    base: Rarity.Legendary,
    members: [[Thing.Silence]],
  },
  {
    thing: Thing.GiftsOfWilderness,
    base: Rarity.Legendary,
  },

  // the store's Moonlit Rings event, and a 3.4 login event (the wiki's event pages)
  {
    thing: Thing.MoonlitPath,
    base: Rarity.Legendary,
    note: "store event",
    members: [[Thing.LittleSavior], [Thing.SingerInDeepspace]],
  },
  {
    thing: Thing.DreamOfAzureSky,
    base: Rarity.Legendary,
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
  { thing: Thing.StarpathsIntertwined, base: Rarity.Legendary },
  // limited events the history pages list (the wiki's Event/History/Version_1 to 3)
  { thing: Thing.GiftsOfBygoneDreams, base: Rarity.Legendary },
  { thing: Thing.LolloCampaignGroundwork, base: Rarity.Legendary },
  { thing: Thing.NewFederationEncounters, base: Rarity.Legendary },
  { thing: Thing.GiftsOfStarpath, base: Rarity.Legendary },
  { thing: Thing.FootprintsOnFrostlands, base: Rarity.Legendary },
  { thing: Thing.DimmrTravelogue, base: Rarity.Legendary },
  { thing: Thing.ShapeOfYesterday, base: Rarity.Legendary },
  { thing: Thing.LetsGoToStartorchAcademy, base: Rarity.Legendary },
  { thing: Thing.UnfrozenTraces, base: Rarity.Legendary },
  { thing: Thing.LolloCampaignImplementation, base: Rarity.Legendary },
  { thing: Thing.GiftsOfSolsworn, base: Rarity.Legendary },
  { thing: Thing.EndstateMatrixDoomsdayCycle, base: Rarity.Legendary },
  { thing: Thing.DimmrTraces, base: Rarity.Legendary },
  { thing: Thing.GiftsOfStarlight, base: Rarity.Legendary },
  { thing: Thing.DepthsOfIllusiveRealmDreamchasers, base: Rarity.Legendary },
  { thing: Thing.GiftsOfDreamchasers, base: Rarity.Legendary },
  { thing: Thing.SweetdreamTuning, base: Rarity.Legendary },
  { thing: Thing.GiftsOfAftertune, base: Rarity.Legendary },
  { thing: Thing.RecapturedActionHighlights, base: Rarity.Legendary },
  { thing: Thing.VirtualCrisisQuadrantTrials, base: Rarity.Legendary },
  { thing: Thing.LolloCampaignNewJourney, base: Rarity.Legendary },
  { thing: Thing.EndstateMatrixAdversityVanguard, base: Rarity.Legendary },
  { thing: Thing.RinascitaEchoFiesta, base: Rarity.Legendary },
  { thing: Thing.TidalPhotography, base: Rarity.Legendary },
  { thing: Thing.TheEvergloriousSummit, base: Rarity.Legendary },
  { thing: Thing.WhereStarsSlumber, base: Rarity.Legendary },
  { thing: Thing.WithYouUnderTheMoon, base: Rarity.Legendary },
  { thing: Thing.TracesOfTides, base: Rarity.Legendary },
  { thing: Thing.AcropolisDocumentarian, base: Rarity.Legendary },
  { thing: Thing.PHROGAMES, base: Rarity.Legendary },
  { thing: Thing.WrapUpYourWorkdayWithZani, base: Rarity.Legendary },
  { thing: Thing.CelebrationAftertunes, base: Rarity.Legendary },
  { thing: Thing.BackToSolaris, base: Rarity.Legendary },
  { thing: Thing.AmidstTheStars, base: Rarity.Legendary },
  { thing: Thing.ConvergingPathsTheMoonChasingFestivalPreparation, base: Rarity.Legendary },
  { thing: Thing.CubieDerbyWarmup, base: Rarity.Legendary },
  { thing: Thing.DepthsOfIllusiveRealmDreamsAblazeInDarkness, base: Rarity.Legendary },
  { thing: Thing.EchoesOfReciprocalTides, base: Rarity.Legendary },
  { thing: Thing.GiftsOfFleetingDreams, base: Rarity.Legendary },
  { thing: Thing.GiftsOfSeaBreeze, base: Rarity.Legendary },
  { thing: Thing.PrintsOfPlateaus, base: Rarity.Legendary },
  { thing: Thing.SanguisPlateausTravelAtlas, base: Rarity.Legendary },
  { thing: Thing.TillWeMeetAgainRinascita, base: Rarity.Legendary },
  { thing: Thing.UncoveringPastHeroes, base: Rarity.Legendary },
  { thing: Thing.WhispersOfTheWaves, base: Rarity.Legendary },
  { thing: Thing.TheGreatAgonGiftsOfGrandOpening, base: Rarity.Legendary },
];
