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
  { thing: Thing.CurtainCall, base: Rarity.Legendary },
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
    base: Rarity.Legendary,
  },
  {
    thing: Thing.ToTheHorizon,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.HellfireAbsolution,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.CrimsonBloom,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.CriticalProtocol,
    base: Rarity.Legendary,
  },
  { thing: Thing.WindSpirals, base: Rarity.Legendary },
  { thing: Thing.MomentaryUnion, base: Rarity.Legendary },
  {
    thing: Thing.PrismaticOverblast,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.SunderingStrike,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.WhereTrustLeadsMe,
    base: Rarity.Legendary,
    aliases: ["Where Trust Leads Me"],
  },
  {
    thing: Thing.FinalActStagecraft,
    base: Rarity.Legendary, aliases: ["Final Act", "Final Act - Stagecraft Form"],
  },
  {
    thing: Thing.FinalActBreakdown,
    base: Rarity.Legendary, aliases: ["Final Act - Breakdown Form"],
  },
  { thing: Thing.Foreclaiming, base: Rarity.Legendary },
  {
    thing: Thing.ForeclaimingInwardVision,
    base: Rarity.Legendary,
    aliases: ["Inward Vision"],
  },
  {
    thing: Thing.HushOfAThousandVoices,
    base: Rarity.Legendary,
  },
  { thing: Thing.BlazingFlames, base: Rarity.Legendary },

  { thing: Thing.FlowerInTheMist, base: Rarity.Legendary },
  { thing: Thing.Unmovable, base: Rarity.Legendary },
  {
    thing: Thing.PurificationForceField,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.RewrittenInWintersMargins,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.UmbralCanopyMiasmaLock,
    base: Rarity.Legendary,
    aliases: ["Miasma Lock"],
  },
  {
    thing: Thing.FlashingThunderSpell,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.FlashingThunderSpellHarmony,
    base: Rarity.Legendary,
    aliases: ["Flashing Thunder Spell - Harmony"],
  },
  {
    thing: Thing.BillowsBeneathHeaven,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.BurialOfThousandSouls,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.SongOfThoroughfare,
    base: Rarity.Legendary,
  },
  { thing: Thing.FortunesFavor, base: Rarity.Legendary },
  { thing: Thing.SqueakieExpress, base: Rarity.Legendary },
  { thing: Thing.ClearAsDay, base: Rarity.Legendary },
  {
    thing: Thing.IntoTheDreamCradle,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.NexusAlight,
    base: Rarity.Legendary,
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
    base: Rarity.Legendary,
    aliases: ["Cripple Movement", "Spoofing Program"],
  },
  {
    thing: Thing.BOOMFireworks,
    base: Rarity.Legendary,
    aliases: ["BOOM Fireworks", "Boom! Fireworks!"],
  },
  {
    thing: Thing.LettingItGo,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.CosmosFrolicking,
    base: Rarity.Common,
    aliases: ["Frolicking"],
  },
];
