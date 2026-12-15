import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const LIBERATIONS: Entry[] = [
  // released resonators only (no beta): names off nanoka 4.0.3, aliases off phrololab's kits
  {
    thing: Thing.DeadeningAbyss,
    base: Rarity.Common,
  },
  {
    thing: Thing.EchoingOrchestra,
    base: Rarity.Common,
  },
  {
    thing: Thing.OmegaStorm,
    base: Rarity.Common,
  },
  {
    thing: Thing.UltimateTactics,
    base: Rarity.Common,
  },
  { thing: Thing.CosmosRave, base: Rarity.Common },
  {
    thing: Thing.PurgeOfLight,
    base: Rarity.Common,
  },
  { thing: Thing.EndLoop, base: Rarity.Common },
  {
    thing: Thing.FervorEfflorescent,
    base: Rarity.Common,
  },
  {
    thing: Thing.EmeraldStormPrelude,
    base: Rarity.Common,
    aliases: ["Emerald Storm"],
  },
  {
    thing: Thing.RadianceOfFealty,
    base: Rarity.Common,
  },

  {
    thing: Thing.EraOfNewWave,
    base: Rarity.Common,
  },
  { thing: Thing.DeathKnell, base: Rarity.Rare },
  {
    thing: Thing.ThunderingWrath,
    base: Rarity.Common,
  },
  {
    thing: Thing.ArborealFlourish,
    base: Rarity.Common,
  },
  {
    thing: Thing.WaltzOfForsakenDepths,
    base: Rarity.Common,
  },
  { thing: Thing.CurtainCall, base: Rarity.Elusive },
  {
    thing: Thing.AKnightsHeartfeltPrayers,
    base: Rarity.Common,
  },
  {
    thing: Thing.BladeOfHowlingSquall,
    base: Rarity.Common,
  },
  {
    thing: Thing.BetweenDawnAndDusk,
    base: Rarity.Common,
  },
  { thing: Thing.Rekindle, base: Rarity.Rare },
  {
    thing: Thing.SunwardConquest,
    base: Rarity.Common,
  },
  {
    thing: Thing.BeneathLunarTides,
    base: Rarity.Common,
  },
  {
    thing: Thing.MomentOfNihility,
    base: Rarity.Common,
  },
  {
    thing: Thing.StriveLionsVigor,
    base: Rarity.Uncommon,
  },
  {
    thing: Thing.Netrunner,
    base: Rarity.Rare,
  },

  { thing: Thing.LivingCanvas, base: Rarity.Rare },
  { thing: Thing.DawnOfEnlightenment, base: Rarity.Rare },
  {
    thing: Thing.CogitationModel,
    base: Rarity.Rare,
  },
  {
    thing: Thing.CommediaImprovviso,
    base: Rarity.Rare,
    aliases: ["Commedia Improvviso"],
  },
  {
    thing: Thing.SingersTripleCadenza,
    base: Rarity.Rare,
  },
  { thing: Thing.BeneathTheSea, base: Rarity.Rare },
  {
    thing: Thing.GlacialGaze,
    base: Rarity.Rare,
  },
  {
    thing: Thing.PhantomEtching,
    base: Rarity.Rare,
  },
  { thing: Thing.ViolentFinale, base: Rarity.Rare },
  {
    thing: Thing.TowardsTheDaybreak,
    base: Rarity.Rare,
    aliases: ["Heavenfall Edict"],
  },
  { thing: Thing.PartyTilDawn, base: Rarity.Rare },

  {
    thing: Thing.FireKissedGlory,
    base: Rarity.Rare,
  },
  {
    thing: Thing.ToTheHorizon,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.HellfireAbsolution,
    base: Rarity.Rare,
  },
  {
    thing: Thing.CrimsonBloom,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.CriticalProtocol,
    base: Rarity.Elusive,
  },
  { thing: Thing.WindSpirals, base: Rarity.Elusive },
  { thing: Thing.MomentaryUnion, base: Rarity.Elusive },
  {
    thing: Thing.PrismaticOverblast,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.SunderingStrike,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.WhereTrustLeadsMe,
    base: Rarity.Elusive,
    aliases: ["Where Trust Leads Me"],
  },
  {
    thing: Thing.FinalActStagecraft,
    base: Rarity.Elusive, aliases: ["Final Act", "Final Act - Stagecraft Form"],
  },
  {
    thing: Thing.FinalActBreakdown,
    base: Rarity.Elusive, aliases: ["Final Act - Breakdown Form"],
  },
  { thing: Thing.Foreclaiming, base: Rarity.Elusive },
  {
    thing: Thing.ForeclaimingInwardVision,
    base: Rarity.Elusive,
    aliases: ["Inward Vision"],
  },
  {
    thing: Thing.HushOfAThousandVoices,
    base: Rarity.Elusive,
  },
  { thing: Thing.BlazingFlames, base: Rarity.Elusive },

  { thing: Thing.FlowerInTheMist, base: Rarity.Elusive },
  { thing: Thing.Unmovable, base: Rarity.Elusive },
  {
    thing: Thing.PurificationForceField,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.RewrittenInWintersMargins,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.UmbralCanopyMiasmaLock,
    base: Rarity.Elusive,
    aliases: ["Miasma Lock"],
  },
  {
    thing: Thing.FlashingThunderSpell,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.FlashingThunderSpellHarmony,
    base: Rarity.Elusive,
    aliases: ["Flashing Thunder Spell - Harmony"],
  },
  {
    thing: Thing.BillowsBeneathHeaven,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.BurialOfThousandSouls,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.SongOfThoroughfare,
    base: Rarity.Elusive,
  },
  { thing: Thing.FortunesFavor, base: Rarity.Elusive },
  { thing: Thing.SqueakieExpress, base: Rarity.Elusive },
  { thing: Thing.ClearAsDay, base: Rarity.Elusive },
  {
    thing: Thing.IntoTheDreamCradle,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.NexusAlight,
    base: Rarity.Elusive,
    aliases: ["Formshift"],
  },

  { thing: Thing.BlazingMight, base: Rarity.Wuwillion },
  // the 500% Motion Value finishers of a Liberation, its own answers
  {
    thing: Thing.FatalFinale,
    base: Rarity.Common,
  },
  {
    thing: Thing.EmeraldStormFinale,
    base: Rarity.Common,
  },
  {
    thing: Thing.TheLastStand,
    base: Rarity.Common,
  },
  {
    thing: Thing.SublimeIsTheSun,
    base: Rarity.Common,
  },
  {
    thing: Thing.SwordOfEternalOath,
    base: Rarity.Common,
  },
  {
    thing: Thing.HeavenfallEdictFinale,
    base: Rarity.Common,
  },
  {
    thing: Thing.HeavenfallEdictOverdrive,
    base: Rarity.Common,
  },
  {
    thing: Thing.PillarsAcrossHeaven,
    base: Rarity.Common,
  },
  {
    thing: Thing.ForeclaimingBladeLiberation,
    base: Rarity.Rare,
    aliases: ["Blade Liberation"],
  },
  {
    thing: Thing.OldNetDeepDiveOverride,
    base: Rarity.Rare,
  },
  {
    thing: Thing.NetrunnerOverride,
    base: Rarity.Rare,
  },
  {
    thing: Thing.SpoofingProgramCrippleMovement,
    base: Rarity.Elusive,
    aliases: ["Cripple Movement", "Spoofing Program"],
  },
  {
    thing: Thing.BOOMFireworks,
    base: Rarity.Elusive,
    aliases: ["BOOM Fireworks", "Boom! Fireworks!"],
  },
  {
    thing: Thing.LettingItGo,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.CosmosFrolicking,
    base: Rarity.Common,
    aliases: ["Frolicking"],
  },
];
