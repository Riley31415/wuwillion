import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// resonators by nation: from there or living there (the fandom list's Affiliation and Faction, encore.moe's Country);
// Mengzhou is the 3.5-3.7 six and Buling, not Huanglong; Septimont is Augusta, Iuno, Lupa and Galbrena
// each resonator's body: the one its model is built on, from the copied game data's asset paths (.../<Body>/<dev
// name>/)
export const RESONATORS: Entry[] = [
  // released resonators by element and in-game name, off nanoka's `element` (1 Glacio .. 6 Havoc); Rover is in each
  {
    thing: Thing.Carlotta,
    base: Rarity.Common,
    members: [
      [Thing.TheLastDance], [Thing.SilentExecution], [Thing.NecessaryMeasures], [Thing.CustomaryGreetings],
      [Thing.ContainmentTactics], [Thing.ImminentOblivion], [Thing.ArtOfViolence], [Thing.ChromaticSplendor],
      [Thing.EraOfNewWave], [Thing.DeathKnell], [Thing.FatalFinale], [Thing.ClosingRemark],
      [Thing.IfOnARainyNightAFamily], [Thing.SplashingSummer], [Thing.Trendsetter],
      [Thing.DealGlacioDMG],
      [Thing.Deconstruction], [Thing.Dispersion],
    ],
  },
  {
    thing: Thing.Sanhua,
    base: Rarity.Common,
    members: [
      [Thing.FrigidLight], [Thing.Detonate], [Thing.EternalFrost], [Thing.GlacialGaze],
      [Thing.ExorcisticAdjuration], [Thing.AsurasStruggle],
      [Thing.BasicAttackDMGAmplification38Pct],
      [Thing.IceBurst],
    ],
  },

  {
    thing: Thing.Zhezhi,
    base: Rarity.Rare,
    members: [
      [Thing.RimeDrapedSprouts], [Thing.DimmingBrush], [Thing.Conjuration], [Thing.Manifestation], [Thing.LivingCanvas],
      [Thing.TrueColors], [Thing.IvoryHerald], [Thing.InklitSpirit], [Thing.MountainsPalette],
      [Thing.ResonanceSkillDMGAmplification25Pct], [Thing.GlacioDMGAmplification20Pct],
      [Thing.StrokeOfGenius], [Thing.CreationsZenith],
    ],
  },
  // the only small man, whom a question of small models never brings to mind
  {
    thing: Thing.Lingyang,
    base: Rarity.Uncommon,
    members: [
      [Thing.MajesticFists], [Thing.FeralRoars], [Thing.GloriousPlunge], [Thing.AncientArts], [Thing.StriveLionsVigor],
      [Thing.FrostyMarks], [Thing.WildHeartsReturn], [Thing.DancingLionsBlessing], [Thing.StridingLion],
      [Thing.DealGlacioDMG],
      [Thing.TailStrike],
    ],
  },
  {
    thing: Thing.Baizhi,
    base: Rarity.Rare,
    members: [
      [Thing.Healing, undefined, "team: her Skill, Liberation, Intro and Outro"],
      [Thing.DestinedPromise], [Thing.EmergencyPlan], [Thing.MomentaryUnion], [Thing.Youtan], [Thing.BloomingGlory],
      [Thing.AllDMGAmplification15Pct], [Thing.HealingOutroEffect],
    ],
  },

  {
    thing: Thing.Hiyuki,
    base: Rarity.Common,
    members: [
      [Thing.Frostburn], [Thing.FlamingSakuraBladeArt], [Thing.BitterfrostForeclaimedSelf], [Thing.ForeclaimedSelf],
      [Thing.FrostSplinterPresentSelf], [Thing.Frostblight], [Thing.Foreclaiming], [Thing.ForeclaimingInwardVision],
      [Thing.ForeclaimingBladeLiberation], [Thing.FlamingSakura], [Thing.Stillmind],
      [Thing.LuneNoire], [Thing.SoundlessPrayer],
      [Thing.GlacioDMGAmplification20Pct],
      [Thing.ForeclaimedSelfVisualForm],
      [Thing.GlacioChafeDebuff], [Thing.Stagnation], [Thing.Frozen], [Thing.GlacioBite], [Thing.Frostbind],
    ],
  },
  {
    thing: Thing.Suisui,
    base: Rarity.Common,
    members: [
      [Thing.Healing, undefined, "team: her Skill Vernal Screen and Inherent Skill"],
      [Thing.FirstlightsHerald], [Thing.UnraveledSpring], [Thing.VernalScreen], [Thing.SongOfThoroughfare],
      [Thing.UponRosyClouds], [Thing.HalcyonDaysOfHarvest],
      [Thing.AllDMGAmplification25Pct], [Thing.HealingOutroEffect], [Thing.InterruptionResistance],
      [Thing.ATKIncrease50Pct], [Thing.InflictGlacioChafe],
      [Thing.GlacioChafeDebuff], [Thing.Frozen],
      [Thing.IlluminatingDew], [Thing.SwallowsCut],
      [Thing.AwakeningSpring],
    ],
  },

  {
    thing: Thing.Lucilla,
    base: Rarity.Common,
    members: [
      [Thing.FreezeFrame], [Thing.Snapshot], [Thing.PhantomFrame], [Thing.Spotlight], [Thing.ClearAsDay],
      [Thing.LettingItGo], [Thing.Casual],
      [Thing.EchoSkillDMGAmplification50Pct], [Thing.GlacioChafeDMGAmplification60Pct],
      [Thing.GlacioChafeDebuff], [Thing.Frozen],
      [Thing.Oblivion],
    ],
  },

  {
    thing: Thing.Youhu,
    base: Rarity.Wuwillion,
    members: [
      [Thing.Healing, undefined, "team: her Skill Scroll Divination and Forte"],
      [Thing.FrostyPunches], [Thing.Frostfall], [Thing.ScrollDivination], [Thing.FortunesFavor], [Thing.APureHeart],
      [Thing.CoordinatedAttackDMGAmplification100Pct],
      [Thing.PoeticEssence],
    ],
  },

  {
    thing: Thing.Changli,
    base: Rarity.Common,
    members: [
      [Thing.BlazingBrilliance], [Thing.BlazingEnlightment], [Thing.FlamingSacrifice], [Thing.TripartiteFlames],
      [Thing.RadianceOfFealty], [Thing.ImmortalBlaze], [Thing.LaurelNymph],
      [Thing.LightOfEmbers],
      [Thing.ResonanceLiberationDMGAmplification25Pct], [Thing.FusionDMGAmplification20Pct],
    ],
  },
  {
    thing: Thing.Encore,
    base: Rarity.Common,
    members: [
      [Thing.WoolyAttack], [Thing.CloudyFrenzy], [Thing.CosmosRupture], [Thing.FlamingWoolies], [Thing.CosmosRave],
      [Thing.CosmosFrolicking], [Thing.ThermalField], [Thing.SmallWoolyBigAdventures], [Thing.Cloudy], [Thing.Cosmos],
      [Thing.WoolyCaptain],
      [Thing.DealFusionDMG],
    ],
  },
  // 4.0's, as announced (Nov 21 Resonator Preview), from the New Federation; brand new, so on every mind; her body
  // off the 3.8 data's Role path
  {
    thing: Thing.Anna,
    base: Rarity.Common,
    members: [
      [Thing.LingeringScent], [Thing.CrownOfSilverThorns],
      [Thing.TuneConcordShifting], [Thing.TuneConcordInterfered],
    ],
  },

  {
    thing: Thing.Mortefi,
    base: Rarity.Uncommon,
    members: [
      [Thing.ImpromptuShow], [Thing.PassionateVariation], [Thing.ViolentFinale], [Thing.FieryGrace],
      [Thing.HeavyAttackDMGAmplification38Pct],
      [Thing.FuryFugue],
    ],
  },
  {
    thing: Thing.Brant,
    base: Rarity.Common,
    members: [
      [Thing.Healing, undefined, "team: his Liberation and Forte's Bravo"],
      [Thing.Shield, undefined, "team: his Forte Returned from Ashes"],
      [Thing.UnflickeringValor], [Thing.CaptainsRhapsody], [Thing.RhapsodicRiff], [Thing.AnchorsAweigh],
      [Thing.ToTheHorizon], [Thing.ReturnedFromAshes], [Thing.SailDayCaptain], [Thing.TheSeasAct],
      [Thing.ResonanceSkillDMGAmplification25Pct], [Thing.FusionDMGAmplification20Pct],
      [Thing.Stagnation, undefined, "at Resonance Chain 1"], [Thing.Lario],
    ],
  },
  {
    thing: Thing.Lupa,
    base: Rarity.Common,
    members: [
      [Thing.WildfireMark], [Thing.FlamingStar], [Thing.Firestrike], [Thing.Starfall], [Thing.WolfsClaw],
      [Thing.WolfsGnawing], [Thing.ShewolfsHunt], [Thing.FireKissedGlory], [Thing.DanceWithTheWolf],
      [Thing.DanceWithTheWolfClimax], [Thing.NowhereToRun], [Thing.Wildfire],
      [Thing.BasicAttackDMGAmplification25Pct], [Thing.FusionDMGAmplification20Pct],
      [Thing.SetTheArenaAblaze], [Thing.Foebreaker],
    ],
  },
  {
    thing: Thing.Aemeath,
    base: Rarity.Common,
    members: [
      [Thing.EverbrightPolestar], [Thing.InfinityCalibration], [Thing.SharedVoyage], [Thing.TowardsTheDaybreak],
      [Thing.HeavenfallEdictFinale], [Thing.HeavenfallEdictOverdrive], [Thing.SnowfluffSeal],
      [Thing.InvisibleStarlight], [Thing.AemeathMech],
      [Thing.AllDMGAmplification20Pct], [Thing.AllDMGAmplification10Pct],
      [Thing.FusionBurstDebuff], [Thing.TuneRuptureShifting], [Thing.TuneRuptureInterfered], [Thing.FusionTrail],
      [Thing.RupturousTrail],
      [Thing.SeraphicDuetOverture], [Thing.SeraphicDuetEncore], [Thing.Starburst],
    ],
  },

  {
    thing: Thing.Mornye,
    base: Rarity.Common,
    members: [
      [Thing.Healing, undefined, "team: her Skill, Syntony Field and Liberation"],
      [Thing.StarfieldCalibrator], [Thing.GroundStateCalibration], [Thing.GeopotentialShift], [Thing.Inversion],
      [Thing.Resolution], [Thing.CriticalProtocol], [Thing.CornerOfTheStarSea],
      [Thing.HoverCannon], [Thing.PlushDream], [Thing.AStepForward],
      [Thing.AllDMGAmplification25Pct],
      [Thing.Stagnation], [Thing.TuneRuptureInterfered], [Thing.ObservationMarker], [Thing.InterferedMarker],
      [Thing.ParticleJet],
    ],
  },
  {
    thing: Thing.Galbrena,
    base: Rarity.Common,
    members: [
      [Thing.LuxAndUmbra], [Thing.SlayersTrigger], [Thing.AshfallBarrage], [Thing.FlamewingVerdict],
      [Thing.VolleyOfDeath], [Thing.EdgeTranscended], [Thing.HellfireAbsolution], [Thing.AshenPursuit],
      [Thing.HuntUnending], [Thing.DemonHypostasis],
      [Thing.DealFusionDMG],
      [Thing.AscentOfMalice],
    ],
  },

  {
    thing: Thing.Denia,
    base: Rarity.Common,
    members: [
      [Thing.ForgedDwarfStar], [Thing.DreamweaversBanquet], [Thing.BubblesAndBaits], [Thing.FinalActStagecraft],
      [Thing.FinalActBreakdown],
      [Thing.DeniasDoll], [Thing.DecoratedShell],
      [Thing.AllDMGAmplification15Pct], [Thing.FusionBurstDMGAmplification60Pct], [Thing.AllDMGAmplification40Pct],
      [Thing.BreakdownForm],
      [Thing.FusionBurstDebuff], [Thing.TuneStrainShifting], [Thing.TuneStrainInterfered],
      [Thing.BanishBreakdownForm],
    ],
    aliases: ["Reminiscence: Denia"],
  },

  {
    thing: Thing.Jingran,
    base: Rarity.Legendary,
    members: [
      [Thing.Shield, undefined, "self: his Inherent Skill Hark the Dust"],
      [Thing.ThousandfoldDeliverance], [Thing.EdgeOfLifeAndDeath], [Thing.DrinkSoul], [Thing.DevilsBane],
      [Thing.SoulRaid], [Thing.StardomeMeander], [Thing.MalevolentEncounter], [Thing.BurialOfThousandSouls],
      [Thing.RisingFortuneAndEbbingEvil], [Thing.Snowpaw], [Thing.ChimeiWangliang],
      [Thing.FarTrekker],
      [Thing.DealFusionDMG],
      [Thing.Yinghuo],
    ],
  },

  {
    thing: Thing.Chixia,
    base: Rarity.Wuwillion,
    members: [
      [Thing.POWPOW], [Thing.WhizzingFightSpirit], [Thing.BlazingFlames], [Thing.AMomentsNotice],
      [Thing.DealFusionDMG],
      [Thing.DAKADAKA], [Thing.BoomBoom],
    ],
  },

  {
    thing: Thing.Yinlin,
    base: Rarity.Common,
    members: [
      [Thing.Stringmaster], [Thing.ZapstringsDance], [Thing.MagneticRoar], [Thing.ThunderingWrath],
      [Thing.SolitaryPath], [Thing.Zapstring], [Thing.PhantasmalThread],
      [Thing.ResonanceLiberationDMGAmplification25Pct], [Thing.ElectroDMGAmplification20Pct],
      [Thing.SinnersMark], [Thing.PunishmentMark],
      [Thing.ChameleonCipher],
    ],
  },
  {
    thing: Thing.RoverElectro,
    base: Rarity.Common,
    members: [
      [Thing.Healing, undefined, "team: Thrum of All Sounds: Aero"],
      [Thing.Deterrence], [Thing.RiposteStrike], [Thing.Thunderclap], [Thing.UltimateTactics], [Thing.Overshock],
      [Thing.AllDMGAmplification25Pct],
      [Thing.ElectroFlareDebuff], [Thing.ElectroRage], [Thing.Stagnation],
      [Thing.ThrumOfAllSounds],
    ],
    aliases: ["Rover", "Electro Rover"],
  },
  {
    thing: Thing.Augusta,
    base: Rarity.Common,
    members: [
      [Thing.Shield, undefined, "team: an Intro in Ruler's Realm; self: Glory's Favor"],
      [Thing.ThunderflareDominion], [Thing.HuntersPath], [Thing.Steelclash], [Thing.ThunderoarBackstep],
      [Thing.ThunderoarSpinslash], [Thing.ThunderoarUppercut], [Thing.WarriorsBlade], [Thing.SunwardConquest],
      [Thing.SublimeIsTheSun], [Thing.SwordOfEternalOath], [Thing.UndyingSunlightPlunge], [Thing.BearerOfLegend],
      [Thing.AllDMGAmplification15Pct],
      [Thing.UndyingSunlightStrike], [Thing.UndyingSunlightLeap],
    ],
  },
  {
    thing: Thing.Yuanwu,
    base: Rarity.Uncommon,
    members: [
      [Thing.Shield, undefined, "S4: the active Resonator, on his Liberation Blazing Might"],
      [Thing.Leihuangquan], [Thing.LeihuangMaster], [Thing.BlazingMight], [Thing.AnElegantCut],
      [Thing.VibrationStrengthReduction],
      [Thing.RumblingSpark], [Thing.ThunderUprising],
    ],
  },

  {
    thing: Thing.XiangliYao,
    base: Rarity.Rare,
    members: [
      [Thing.VeritysHandle], [Thing.Probe], [Thing.Deduction], [Thing.CogitationModel], [Thing.LawOfReigns],
      [Thing.ResilientTruthseeker],
      [Thing.CoordinatedAttack],
      [Thing.Decipher], [Thing.Revamp],
    ],
    aliases: ["XLY"],
  },
  {
    thing: Thing.Calcharo,
    base: Rarity.Common,
    members: [
      [Thing.GnawingFangs], [Thing.DeathMessenger], [Thing.Mercy], [Thing.ExterminationOrder], [Thing.PhantomEtching],
      [Thing.ShadowyRaid], [Thing.Phantom], [Thing.InTheShadows],
      [Thing.DealElectroDMG],
    ],
  },

  {
    thing: Thing.Rebecca,
    base: Rarity.Common,
    members: [
      [Thing.SkullThrasher], [Thing.MixNMatch], [Thing.BangBangBangGuts], [Thing.EatLeadHuntress],
      [Thing.RatTatTatHuntress], [Thing.TacticalTweaks], [Thing.PartyTilDawn], [Thing.BOOMFireworks],
      [Thing.AllDMGAmplification15Pct], [Thing.DealElectroDMG], [Thing.HeavyAttackDMGAmplification35Pct],
      [Thing.Stagnation], [Thing.HackShifting], [Thing.HackInterfered],
      [Thing.Meltdown],
    ],
  },

  {
    thing: Thing.Hsin,
    base: Rarity.Common,
    members: [
      [Thing.Healing, undefined, "self: as the Moon Fox, out of combat only"],
      [Thing.BloomingJadehaven], [Thing.ManifoldBloom], [Thing.PillarsAligned], [Thing.ReignAtEase],
      [Thing.AnsweringFormRealmWanderer], [Thing.AnsweringFormReignAtEase], [Thing.IlluminingFormBeholdingAllHorizons],
      [Thing.HeartwardByMoon], [Thing.NexusAlight], [Thing.PillarsAcrossHeaven], [Thing.AnsweringFormRealmProtector],
      [Thing.IlluminingFormStillingAllHorizons], [Thing.AnsweringFormManifoldUnison], [Thing.SpringInBloom],
      [Thing.WhereDreamsShineClear], [Thing.XuanfangMechanism], [Thing.TrueToHeart],
      [Thing.MoonFox],
      [Thing.ElectroDMGAmplification20Pct], [Thing.DealElectroDMG], [Thing.AllDMGAmplification20Pct],
      [Thing.ElectroFlareDebuff], [Thing.ElectroRage], [Thing.Stagnation, undefined, "with 50 Heart of Thunder"],
    ],
  },
  {
    thing: Thing.Suoming,
    base: Rarity.Common,
    members: [
      [Thing.UnspokenRue], [Thing.FurledCanopy], [Thing.UnfurledCanopy], [Thing.FurledCanopyRiftCleaver],
      [Thing.UmbralCanopyMiasmaLock], [Thing.UmbralCanopyEngravedHeart], [Thing.FurledCanopySealedDelusion],
      [Thing.GlazedRoseate], [Thing.GildedSable],
      [Thing.ResonanceSkillDMGAmplification25Pct], [Thing.ElectroDMGAmplification20Pct],
      [Thing.Stagnation],
    ],
  },

  {
    thing: Thing.Buling,
    base: Rarity.Rare,
    members: [
      [Thing.Healing, undefined, "team: her Heavy Attacks, Intro and Outro"],
      [Thing.HexagramCallsLightningFalls], [Thing.GhostGateOmen], [Thing.MountainOverThunder],
      [Thing.ThunderOverMountain], [Thing.TwinMountains], [Thing.TwinThunders], [Thing.InShadowThunderStirs],
      [Thing.FlashingThunderSpell], [Thing.FlashingThunderSpellHarmony], [Thing.EnsembleOfHunyuan],
      [Thing.AllDMGAmplification15Pct], [Thing.HealingOutroEffect],
      [Thing.ElectroFlareDebuff], [Thing.ElectroRage],
    ],
  },

  {
    thing: Thing.Lumi,
    base: Rarity.Wuwillion,
    members: [
      [Thing.NavigationSupport], [Thing.SearchlightService], [Thing.SqueakieExpress], [Thing.Squeakie],
      [Thing.WildernessNavigator],
      [Thing.ResonanceSkillDMGAmplification38Pct],
      [Thing.EnergizedPounce], [Thing.EnergizedRebound], [Thing.Laser],
    ],
  },

  {
    thing: Thing.Jiyan,
    base: Rarity.Common,
    members: [
      [Thing.VerdantSummit], [Thing.LoneLance], [Thing.BannerOfTriumph], [Thing.AbyssalSlash], [Thing.LanceOfQingloong],
      [Thing.WindborneStrike], [Thing.Windqueller], [Thing.EmeraldStormPrelude], [Thing.EmeraldStormFinale],
      [Thing.RiversideGames], [Thing.ReplicaOfPastDays], [Thing.PasturesLikeOldTimes], [Thing.HeavyIsTheBurden],
      [Thing.CoordinatedAttack],
    ],
  },
  {
    thing: Thing.RoverAero,
    base: Rarity.Common,
    members: [
      [Thing.Healing, undefined, "team: Omega Storm and Cloudburst Dance"],
      [Thing.BloodpactsPledge], [Thing.WindCutter], [Thing.RazorWind], [Thing.IllusionBreaker], [Thing.OmegaStorm],
      [Thing.UnboundFlow],
      [Thing.MaxNegativeStatusStacksPlus3],
      [Thing.AeroErosionDebuff],
      [Thing.CloudburstDance],
    ],
    aliases: ["Rover", "Aero Rover"],
  },
  {
    thing: Thing.Cartethyia,
    base: Rarity.Common,
    members: [
      [Thing.Healing, undefined, "self: Blade of Howling Squall restores 50% Max HP"],
      [Thing.DefiersThorn], [Thing.SwordToCarveMyForms], [Thing.SwordToBearTheirNames],
      [Thing.AKnightsHeartfeltPrayers], [Thing.BladeOfHowlingSquall], [Thing.ThornyRain],
      [Thing.FleurdelysVisualForm],
      [Thing.AeroDMGAmplification175Pct],
      [Thing.AeroErosionDebuff], [Thing.Stagnation],
      [Thing.SwordToAnswerWavesCall], [Thing.MayTempestBreakTheTides],
    ],
    aliases: ["Fleurdelys"],
  },

  {
    thing: Thing.Iuno,
    base: Rarity.Common,
    members: [
      [Thing.NewMoon],
      [Thing.Healing, undefined, "team: her Forte Dodge Counter and Full Moon Domain"],
      [Thing.Shield, undefined, "self: her Inherent Skill Waxing Ascent"],
      [Thing.MoongazersSigil], [Thing.MoonSteps], [Thing.AbsoluteFullness], [Thing.ForesightFugue],
      [Thing.EnhancedArcBeyondTheEdge], [Thing.BeneathLunarTides], [Thing.TheUnmeasuredOne],
      [Thing.DealAeroDMG], [Thing.HeavyAttackDMGAmplification50Pct],
    ],
  },
  {
    thing: Thing.Ciaccona,
    base: Rarity.Common,
    members: [
      [Thing.Shield, undefined, "self: Interlude Tune, after her Liberation"],
      [Thing.WoodlandAria], [Thing.QuadrupleTimeSteps], [Thing.QuadrupleDownbeat], [Thing.HarmonicAllegro],
      [Thing.SingersTripleCadenza], [Thing.EnsembleSylph], [Thing.SongsOfSeasons],
      [Thing.AeroErosionDMGAmplification100Pct],
      [Thing.AeroErosionDebuff],
    ],
  },
  // her Aero kit, as Rover's are his: the person is Yangyang, and Yangyang: Xuanling her Havoc kit
  {
    thing: Thing.YangyangAero,
    name: "Yangyang",
    base: Rarity.Common,
    members: [
      [Thing.FeatherAsBlade], [Thing.StormyStrike], [Thing.ZephyrSong], [Thing.ZephyrDomain], [Thing.WindSpirals],
      [Thing.AWingedSong],
      [Thing.Restore4ResonanceEnergyPerSecond],
      [Thing.FeatherRelease],
    ],
    aliases: ["Aero Yangyang"],
  },

  {
    thing: Thing.Jianxin,
    base: Rarity.Uncommon,
    members: [
      [Thing.Healing, undefined, "the active Resonator, while her shield lasts"],
      [Thing.Shield, undefined, "self: her Forte Heavy Attack's Zhoutian Progress"],
      [Thing.Fengyiquan], [Thing.PrimordialChiSpiral], [Thing.CalmingAir], [Thing.SpecialChiCounter],
      [Thing.PurificationForceField], [Thing.OneWithEverything],
      [Thing.ResonanceLiberationDMGAmplification38Pct],
    ],
  },
  {
    thing: Thing.Sigrika,
    base: Rarity.Common,
    members: [
      [Thing.SolswornCiphers], [Thing.OneTwoThree], [Thing.Elucidated], [Thing.SchemataOfRunes],
      [Thing.RoyanCloseQuartersCombat], [Thing.WhereTrustLeadsMe], [Thing.LearnMyTrueName], [Thing.RunicOutburst],
      [Thing.InThisVeryMoment], [Thing.Homebound], [Thing.AntlerAndMask], [Thing.Soliskin],
      [Thing.DealAeroDMG], [Thing.Stagnate],
      [Thing.Stagnation],
      [Thing.RunicChainWhip], [Thing.RunicSoliskin], [Thing.SoliskinToTheAid],
    ],
  },

  {
    thing: Thing.Qiuyuan,
    base: Rarity.Legendary,
    members: [
      [Thing.InksplashOfMind],
      [Thing.EmeraldSentence], [Thing.Inkwash], [Thing.ThroughTheGroves], [Thing.SunderingStrike], [Thing.LoneDrifter],
      [Thing.DealAeroDMG], [Thing.EchoSkillDMGAmplification50Pct],
      [Thing.Stagnation],
      [Thing.ThusSpokeTheBladeToTeach], [Thing.ThusSpokeTheBladeToSave], [Thing.ThusSpokeTheBladeToSacrifice],
    ],
  },

  {
    thing: Thing.Qingxiao,
    base: Rarity.Common,
    members: [
      [Thing.GlintOfClouds], [Thing.StringsToSteel], [Thing.HeavensReckoningEphemeralTranscendence],
      [Thing.Stringblade], [Thing.SeveringNote], [Thing.BillowsBeneathHeaven], [Thing.HeavensReckoning],
      [Thing.LingeringSong], [Thing.Cloudbloom], [Thing.SilkenCloud],
      [Thing.DealAeroDMG],
      [Thing.TuneStrainShifting], [Thing.TuneStrainInterfered], [Thing.Mindlock],
    ],
  },

  {
    thing: Thing.Aalto,
    base: Rarity.Wuwillion,
    members: [
      [Thing.HalfTruths], [Thing.ShiftTrick], [Thing.FlowerInTheMist], [Thing.InformationBroker],
      [Thing.AeroDMGAmplification23Pct],
      [Thing.MistBullet],
    ],
  },

  {
    thing: Thing.Shorekeeper,
    base: Rarity.Common,
    members: [
      [Thing.Healing, undefined, "team: her Skill, Stellarealm and Intro"],
      [Thing.StellarSymphony], [Thing.OriginCalculus], [Thing.ChaosTheory], [Thing.EndLoop], [Thing.DimStarButterfly],
      [Thing.AlwaysAndEver],
      [Thing.AllDMGAmplification15Pct], [Thing.InterruptionResistance], [Thing.UnboundForm],
      [Thing.Illation], [Thing.Transmutation],
    ],
  },
  {
    thing: Thing.RoverSpectro,
    base: Rarity.Common,
    members: [
      [Thing.Healing, undefined, "S4: team, Resonating Lamella on her Liberation"],
      [Thing.VibrationManifestation], [Thing.Resonance], [Thing.Aftertune], [Thing.ResonatingSlashes],
      [Thing.EchoingOrchestra],
      [Thing.StasisField],
      [Thing.SpectroFrazzleDebuff], [Thing.Shimmer],
      [Thing.ResonatingSpin], [Thing.ResonatingEchoes],
    ],
    aliases: ["Rover", "Spectro Rover"],
  },
  {
    thing: Thing.Jinhsi,
    base: Rarity.Common,
    members: [
      [Thing.AgesOfHarvest], [Thing.SlashOfBreakingDawn], [Thing.TrailingLightsOfEons], [Thing.PurgeOfLight],
      [Thing.IlluminousEpiphany], [Thing.CrescentDivinity], [Thing.PeachBlossom],
      [Thing.AbyssalAscension], [Thing.Incarnation],
      [Thing.IncandescenceGain],
    ],
  },
  {
    thing: Thing.Verina,
    base: Rarity.Common,
    members: [
      [Thing.Healing, undefined, "team: her Liberation's mark, Forte attacks and Outro"],
      [Thing.Shield, Rarity.Wuwillion,
        "team: Grace of Life saves a teammate from a fatal blow, once every 10 minutes"],
      [Thing.Cultivation], [Thing.StarflowerBlooms], [Thing.BotanyExperiment], [Thing.ArborealFlourish],
      [Thing.BuddingGreen],
      [Thing.AllDMGAmplification15Pct], [Thing.HealingOutroEffect],
      [Thing.PhotosynthesisMark],
    ],
  },
  // 4.0's second half, as announced (Nov 21 Resonator Preview), from the New Federation; brand new, so on every mind;
  // her body as known ahead of the game data, which does not have it until 4.0
  {
    thing: Thing.Lucielle,
    base: Rarity.Common,
    members: [
      [Thing.SleepyCat],
      [Thing.TuneConcordShifting], [Thing.TuneConcordInterfered],
    ],
  },

  {
    thing: Thing.Phoebe,
    base: Rarity.Common,
    members: [
      [Thing.LuminousHymn], [Thing.OComeDivineLight], [Thing.Starflash], [Thing.ToWhereLightShines],
      [Thing.DawnOfEnlightenment], [Thing.AbsolutionLitany], [Thing.AttentiveHeart], [Thing.HymnOfTheDeep],
      [Thing.DealSpectroDMG], [Thing.SpectroFrazzleDMGAmplification100Pct], [Thing.SpectroRESReduction10Pct],
      [Thing.SpectroFrazzleDebuff], [Thing.Stagnation],
      [Thing.UtterConfession],
    ],
    aliases: ["Peeb"],
  },
  {
    thing: Thing.Zani,
    base: Rarity.Common,
    members: [
      [Thing.BlazingJustice], [Thing.RoutineNegotiation], [Thing.Breakthrough], [Thing.RestlessWatch],
      [Thing.BetweenDawnAndDusk], [Thing.Rekindle], [Thing.TheLastStand], [Thing.ABlazeInTheDark],
      [Thing.DowntownRepose], [Thing.DaybreakHorizon],
      [Thing.DealSpectroDMG], [Thing.SpectroDMGAmplification20Pct],
      [Thing.InfernoMode],
      [Thing.HeliacalEmber], [Thing.Stagnation],
      [Thing.ScorchingLight],
      [Thing.ForcibleRiposte], [Thing.CrisisResponseProtocol],
    ],
  },
  {
    thing: Thing.Lucy,
    base: Rarity.Rare,
    members: [
      [Thing.SpectralTrigger], [Thing.LockedThread], [Thing.ThreadShredding], [Thing.DualThreading],
      [Thing.MultiThreading], [Thing.SingleThreading], [Thing.ProtocolBreach], [Thing.Netrunner],
      [Thing.OldNetDeepDiveOverride], [Thing.NetrunnerOverride], [Thing.SpoofingProgramCrippleMovement],
      [Thing.CountermeasureProgram],
      [Thing.BasicAttackDMGAmplification25Pct], [Thing.AllDMGAmplification20Pct], [Thing.DMGReduction30Pct],
      [Thing.Stagnate],
      [Thing.Stagnation], [Thing.HackShifting], [Thing.HackInterfered], [Thing.BreachProtocol],
      [Thing.CyberwareMalfunction],
      [Thing.DataCrash], [Thing.Deadlock],
    ],
  },

  {
    thing: Thing.Lynae,
    base: Rarity.Common,
    members: [
      [Thing.SpectrumBlaster], [Thing.ChromaDrift], [Thing.SparkCollision], [Thing.LynaeStylePalettes],
      [Thing.PrismaticOverblast], [Thing.VisualImpact], [Thing.LetsHitTheRoad], [Thing.UnboundBrilliance],
      [Thing.Peppermint], [Thing.BloomingSpectrum],
      [Thing.AllDMGAmplification15Pct], [Thing.ResonanceLiberationDMGAmplification25Pct], [Thing.DealSpectroDMG],
      [Thing.TuneRuptureShifting], [Thing.TuneStrainShifting], [Thing.TuneRuptureInterfered],
      [Thing.SpectralAnalysis],
    ],
  },

  {
    thing: Thing.LuukHerssen,
    base: Rarity.Legendary,
    members: [
      [Thing.DaybreakersSpine], [Thing.SuchIsLight], [Thing.ReunionOfAllTheFallen], [Thing.RewrittenInWintersMargins],
      [Thing.ClinicalGold],
      [Thing.DealSpectroDMG],
      [Thing.TuneStrainShifting], [Thing.TuneStrainInterfered],
      [Thing.GavelOfEarthshaker], [Thing.IchorBlade],
    ],
    aliases: ["Luuk"],
  },

  {
    thing: Thing.Lily,
    base: Rarity.Common,
    members: [
      [Thing.Healing, undefined, "team: her Liberation's Slumberland and Forte"],
      [Thing.Shield, undefined, "self: her Liberation; a cheat-death shield from Flowers for You"],
      [Thing.Lullaby], [Thing.MendAndCleanse], [Thing.FairytalesFinale], [Thing.PhantasmsEnd], [Thing.WovenFairytale],
      [Thing.WovenPhantasm], [Thing.DreamBlend], [Thing.IntoTheDreamCradle], [Thing.Dreambind],
      [Thing.OrisonOfTheDreamCradle],
      [Thing.AllDMGAmplification25Pct],
    ],
  },

  {
    thing: Thing.Camellya,
    base: Rarity.Common,
    members: [
      [Thing.RedSpring], [Thing.Burgeoning], [Thing.Pruning], [Thing.ValseOfBloomAndBlight], [Thing.Ephemeral],
      [Thing.FervorEfflorescent], [Thing.ForkingPathsAmongTheStars], [Thing.InFullBloom], [Thing.BlossomMode],
      [Thing.DealHavocDMG],
    ],
  },
  {
    thing: Thing.Phrolova,
    base: Rarity.Common,
    members: [
      [Thing.LetheanElegy], [Thing.MovementOfLifeAndDeath], [Thing.ScarletCoda], [Thing.WhispersInAFleetingDream],
      [Thing.WaltzOfForsakenDepths], [Thing.CurtainCall], [Thing.MovementOfFateAndFinality], [Thing.SuiteOfImmortality],
      [Thing.HecateCompanion], [Thing.FromTheBeyond],
      [Thing.HeavyAttackDMGAmplification25Pct], [Thing.HavocDMGAmplification20Pct],
      [Thing.Stagnation],
      [Thing.MurmursInAHauntingDream],
    ],
    aliases: ["Frolova"],
  },
  {
    thing: Thing.RoverHavoc,
    base: Rarity.Common,
    members: [
      [Thing.Healing, undefined, "S3: self, Basic Attack 5 in Dark Surge"],
      [Thing.Tuneslayer], [Thing.Wingblade], [Thing.DeadeningAbyss], [Thing.UmbraLifetaker],
      [Thing.DealHavocDMG], [Thing.DarkSurge],
      [Thing.Devastation], [Thing.Thwackblade],
    ],
    aliases: ["Rover", "Havoc Rover"],
  },

  {
    thing: Thing.Chisa,
    base: Rarity.Common,
    members: [
      [Thing.Healing, undefined, "team: her Basic Attack's snip and Liberation"],
      [Thing.Shield, undefined, "team: her Forte attack Sawring - Eradication"],
      [Thing.Kumokiri], [Thing.ReignOfSilence], [Thing.DeathSnip], [Thing.RendingLunge], [Thing.ThreadWithdrawn],
      [Thing.SeveredFacet], [Thing.FracturedComposition], [Thing.MomentOfNihility],
      [Thing.PeachParfait], [Thing.HerWayHere], [Thing.Namipon],
      [Thing.MaxNegativeStatusStacksPlus3],
      [Thing.HavocBaneDebuff], [Thing.Stagnation], [Thing.UnseenSnare],
      [Thing.SawringBlitz], [Thing.SawringEradication], [Thing.SerratedLoop],
      [Thing.DEFIgnore18],
    ],
  },
  {
    thing: Thing.Cantarella,
    base: Rarity.Rare,
    members: [
      [Thing.Healing, undefined, "team: her Forte's Trance attacks"],
        [Thing.WhispersOfSirens], [Thing.IllusionCollapse], [Thing.DelusiveDive], [Thing.DanceWithShadows],
        [Thing.BeneathTheSea], [Thing.PerceptionDrain],
      [Thing.AFleetingNightsDream], [Thing.Dreamweaver], [Thing.HallucinativeHues],
      [Thing.ResonanceSkillDMGAmplification25Pct], [Thing.HavocDMGAmplification20Pct],
      [Thing.HazyDream],
    ],
  },
  {
    thing: Thing.Roccia,
    base: Rarity.Common,
    members: [
      [Thing.Tragicomedy], [Thing.PeroEasy], [Thing.AcrobaticTrick], [Thing.CommediaImprovviso],
      [Thing.StarryIsTheNight], [Thing.Pero], [Thing.WhatsInTheBox],
      [Thing.BasicAttackDMGAmplification25Pct], [Thing.HavocDMGAmplification20Pct],
      [Thing.RealFantasy],
    ],
  },
  {
    thing: Thing.Danjin,
    base: Rarity.Uncommon,
    members: [
      [Thing.Healing, undefined, "self: her Forte Heavy Attack Chaoscleave"],
      [Thing.Execution], [Thing.Chaoscleave], [Thing.Scatterbloom], [Thing.CrimsonFragment], [Thing.CrimsonBloom],
      [Thing.RedJade],
      [Thing.HavocDMGAmplification23Pct],
      [Thing.IncineratingWill],
    ],
  },

  {
    thing: Thing.YangyangXuanling,
    base: Rarity.Common,
    members: [
      [Thing.AzureOath], [Thing.SuccorAndSmite], [Thing.FeathersEdge], [Thing.HushOfAThousandVoices], [Thing.CloudLark],
      [Thing.BoundlessAzure],
      [Thing.HavocDMGAmplification20Pct], [Thing.DealHavocDMG],
      [Thing.HavocBaneDebuff], [Thing.Stagnation, undefined, "at Resonance Chain 1"],
      [Thing.HarkTheWind],
    ],
    aliases: ["Xuanling", "Yangyang", "Havoc Yangyang"],
  },

  {
    thing: Thing.Taoqi,
    base: Rarity.Wuwillion,
    members: [
      [Thing.Healing, Rarity.Wuwillion, "self: her Skill Fortified Defense"],
      [Thing.Shield, undefined, "team: Rocksteady Shields from her Skill; her Forte's Power Shift"],
      [Thing.ConcealedEdge], [Thing.FortifiedDefense], [Thing.Unmovable], [Thing.AQuietMoment],
      [Thing.ResonanceSkillDMGAmplification38Pct],
      [Thing.TimedCounters],
    ],
  },

  {
    thing: Thing.Rover,
    base: Rarity.Common,
    members: [
      [Thing.PurrfectPitch], [Thing.NotEvenClose], [Thing.StarbrightResonance], [Thing.TrailsOfCompanionStars],
      [Thing.UnfetteredDoveThroughDayAndNight], [Thing.TheStarsThatShineForYou], [Thing.PerpetualSpark],
      [Thing.WanderingTraveler], [Thing.Abby],
    ],
    aliases: ["Rover: Spectro", "Rover: Havoc", "Rover: Aero", "Rover: Electro", "Spectro Rover", "Havoc Rover",
      "Aero Rover", "Electro Rover"],
  },
  // the person, both kits' names hers: quests, regions, organizations and her model
  { thing: Thing.Yangyang, base: Rarity.Common, aliases: ["Yangyang: Xuanling", "Aero Yangyang", "Havoc Yangyang"] },
];
