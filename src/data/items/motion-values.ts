import type { Entry } from "../model.js";
import { Thing } from "../thing.js";

// a group of its own, so no action type question takes it
export const MOTION_VALUES: Entry[] = [
  // how much DMG Multiplier an attack deals: every hit of one press summed, at skill Lv 10
  {
    thing: Thing.Over500,
    members: [
      [Thing.Burgeoning, undefined, "with buff Sweet Dream"], [Thing.PillarsAligned], [Thing.ScarletCoda],
      [Thing.ImminentOblivion], [Thing.FlamingSacrifice], [Thing.CosmosRupture], [Thing.LanceOfQingloong],
      [Thing.DeathMessenger], [Thing.Chaoscleave], [Thing.QuadrupleDownbeat], [Thing.BitterfrostForeclaimedSelf],
      [Thing.AnsweringFormRealmWanderer], [Thing.Wingblade], [Thing.FlamingWoolies], [Thing.WarriorsBlade],
      [Thing.Ephemeral], [Thing.ChromaticSplendor], [Thing.Spotlight], [Thing.EnhancedArcBeyondTheEdge],
      [Thing.SpecialChiCounter], [Thing.DeadeningAbyss], [Thing.EchoingOrchestra], [Thing.OmegaStorm],
      [Thing.UltimateTactics], [Thing.PurgeOfLight], [Thing.FervorEfflorescent], [Thing.RadianceOfFealty],
      [Thing.EraOfNewWave, undefined, "with buff +80% DMG Multiplier"], [Thing.ThunderingWrath],
      [Thing.BeneathLunarTides], [Thing.MomentOfNihility], [Thing.CogitationModel], [Thing.CommediaImprovviso],
      [Thing.GlacialGaze], [Thing.PhantomEtching], [Thing.FireKissedGlory], [Thing.ToTheHorizon],
      [Thing.HellfireAbsolution], [Thing.CrimsonBloom], [Thing.CriticalProtocol], [Thing.PrismaticOverblast],
      [Thing.SunderingStrike], [Thing.WhereTrustLeadsMe], [Thing.FinalActBreakdown],
      [Thing.HushOfAThousandVoices], [Thing.PurificationForceField], [Thing.RewrittenInWintersMargins],
      [Thing.UmbralCanopyMiasmaLock], [Thing.BillowsBeneathHeaven], [Thing.BurialOfThousandSouls], [Thing.FatalFinale],
      [Thing.EmeraldStormFinale], [Thing.TheLastStand], [Thing.SublimeIsTheSun], [Thing.SwordOfEternalOath],
      [Thing.HeavenfallEdictFinale], [Thing.HeavenfallEdictOverdrive], [Thing.PillarsAcrossHeaven],
      [Thing.ForeclaimingBladeLiberation], [Thing.OldNetDeepDiveOverride], [Thing.NetrunnerOverride],
      [Thing.SpoofingProgramCrippleMovement], [Thing.BOOMFireworks], [Thing.LettingItGo], [Thing.CosmosFrolicking],
      [Thing.PerceptionDrain], [Thing.ReturnedFromAshes], [Thing.LawOfReigns], [Thing.Overshock],
      [Thing.HeavensReckoning], [Thing.DanceWithTheWolf], [Thing.DanceWithTheWolfClimax], [Thing.LearnMyTrueName],
      [Thing.RunicOutburst], [Thing.VisualImpact], [Thing.AbsolutionLitany], [Thing.UmbraLifetaker],
      [Thing.UnboundFlow], [Thing.UndyingSunlightPlunge], [Thing.UmbralCanopyEngravedHeart],
      [Thing.AnsweringFormRealmProtector], [Thing.IlluminingFormStillingAllHorizons],
      [Thing.IlluminousEpiphany, undefined, "with buff Incandescence"], [Thing.CrescentDivinity],
      [Thing.MovementOfFateAndFinality], [Thing.NowhereToRun], [Thing.SuiteOfImmortality],
      [Thing.AnsweringFormManifoldUnison], [Thing.FrostyMarks],
      [Thing.ClosingRemark], [Thing.ThermalField], [Thing.AshenPursuit], [Thing.RisingFortuneAndEbbingEvil],
      [Thing.ShadowyRaid], [Thing.InThisVeryMoment], [Thing.LingeringSong], [Thing.AttentiveHeart],
      [Thing.BlazingFlames], [Thing.LeapingFlames], [Thing.SqueakieExpress], [Thing.BowToTheLastLight],
      [Thing.SparkCollision, undefined, "at 3 charges"], [Thing.PrimordialChiSpiral],
      // the Tune Responses scale on Tune AMP, not ATK, but their multipliers clear 500% all the same
      [Thing.Meltdown], [Thing.DataCrash], [Thing.SpectralAnalysis], [Thing.Starburst],
    ],
  },
];
