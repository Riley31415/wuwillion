import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const WASTES_TOKENS: Entry[] = [
  // Whimpering Wastes' Tokens, every one any season offered (seasons 1-26, the standing pool by its Start/EndSeason;
  // the game data's slashbufftoitem, named by encore.moe's item data); the more seasons it ran, the commoner; one of a
  // set (Captain's Seal, Lost Flag, Lone Light) is also known by the word that tells it apart
  {
    thing: Thing.RevelerCaptainsSeal,
    base: Rarity.Common, note: "amplifies all Attribute DMG 25%",
    aliases: ["Reveler"],
  },
  {
    thing: Thing.FallingStarThatTearsFateApart,
    base: Rarity.Common, note: "permanent Burning Waves, 50% more DMG",
  },
  {
    thing: Thing.TheScaleOfHeartAndSoul,
    base: Rarity.Common, note: "Tune Strain - Shifting 40% DMG, Tune Break bonus",
    aliases: ["Scale of Heart and Soul"],
  },
  {
    thing: Thing.GazeThatDrownsInDream,
    base: Rarity.Common, note: "Electro/Aero DMG Bonus, Ember on shield",
    aliases: ["The Gaze that Drowns in Dream"],
  },
  {
    thing: Thing.TheEyeThatGazesIntoTheAbyss,
    base: Rarity.Common, note: "Glacio Chafe DMG taken up 50%",
    aliases: ["Eye That Gazes into the Abyss"],
  },

  { thing: Thing.FusionErodedCoin, base: Rarity.Common, note: "Fusion DMG +20%", aliases: ["Fusion"] },
  { thing: Thing.GlacioErodedCoin, base: Rarity.Common, note: "Glacio DMG +20%", aliases: ["Glacio"] },
  {
    thing: Thing.ElectroErodedCoin,
    base: Rarity.Common, note: "Electro DMG +20%",
    aliases: ["Electro"],
  },
  { thing: Thing.AeroErodedCoin, base: Rarity.Common, note: "Aero DMG +20%", aliases: ["Aero"] },
  {
    thing: Thing.SpectroErodedCoin,
    base: Rarity.Common, note: "Spectro DMG +20%",
    aliases: ["Spectro"],
  },
  { thing: Thing.HavocErodedCoin, base: Rarity.Common, note: "Havoc DMG +20%", aliases: ["Havoc"] },
  {
    thing: Thing.ABreezeFromFarawayShores,
    base: Rarity.Rare, note: "Aero Erosion stacks Aero DMG Bonus",
    aliases: ["Breeze from Faraway Shores"],
  },
  {
    thing: Thing.HavenThatGleamsElegantly,
    base: Rarity.Rare, note: "Fusion DMG Bonus, Ember on Echo Skill",
    aliases: ["The Haven that Gleams Elegantly"],
  },
  {
    thing: Thing.AQuestionWithManyAnswers,
    base: Rarity.Rare, note: "ignore 20% DEF vs Negative Statuses",
    aliases: ["Question with Many Answers"],
  },
  {
    thing: Thing.TorchThatIgnitesTheLastingNight,
    base: Rarity.Rare, note: "Aero DMG +35%, Echo Skill DMG taken +30%",
    aliases: ["The Torch that Ignites the Lasting Night"],
  },
  {
    thing: Thing.SilverShuttleFaringThroughDream,
    base: Rarity.Rare, note: "Fusion and Fusion Burst DMG taken up",
    aliases: ["The Silver Shuttle Faring through Dream"],
  },
  {
    thing: Thing.TheMirrorReflectingTheBeyond,
    base: Rarity.Rare, note: "60% more DMG after Havoc Bane",
    aliases: ["Mirror Reflecting the Beyond"],
  },
  {
    thing: Thing.LampThatIlluminatesTheIllusion,
    base: Rarity.Rare, note: "shields stack Fusion and Heavy Attack DMG",
    aliases: ["The Lamp That Illuminates the Illusion"],
  },
  {
    thing: Thing.AssistanceRarePact,
    base: Rarity.Rare, note: "summons a support Echo",
    aliases: ["Assistance Rare Pact", "Rare Pact"],
  },

  {
    thing: Thing.TheGospelThatReceivesHarmonizedPraise,
    base: Rarity.Rare, note: "Intro: team Crit. Rate 40%, Crit. DMG 80%",
    aliases: ["Gospel that Receives Harmonized Praise"],
  },
  {
    thing: Thing.TheSailsThatDisplayEndeavor,
    base: Rarity.Rare, note: "Liberation amplifies Resonance Skill DMG 90%",
    aliases: ["Sails that Display Endeavor"],
  },
  {
    thing: Thing.TheAmbitionThatLiesHidden,
    base: Rarity.Rare, note: "Spectro DMG per Spectro Frazzle stack",
    aliases: ["Ambition that Lies Hidden"],
  },
  {
    thing: Thing.TheGazeThatPiercesThroughTime,
    base: Rarity.Rare, note: "Coordinated Attacks stack Basic Attack DMG",
    aliases: ["Gaze that Pierces Through Time"],
  },
  {
    thing: Thing.TheStigmaThatSignifiesVainglory,
    base: Rarity.Rare, note: "mid-air DMG amplified 80%",
    aliases: ["Stigma that Signifies Vainglory"],
  },
  {
    thing: Thing.WhispersFromDimAbyss,
    base: Rarity.Rare, note: "Fusion DMG Bonus, Liberation Energy refund",
    aliases: ["Whispers from the Dim Abyss"],
  },
  {
    thing: Thing.SailAgainstTheStorm,
    base: Rarity.Rare, note: "Echo Skills stack Havoc DMG",
  },
  {
    thing: Thing.BlueprintWhereStarsAreEtched,
    base: Rarity.Rare, note: "Fusion DMG Bonus, Fusion Burst DMG taken +100%",
    aliases: ["The Blueprint Where Stars Are Etched"],
  },
  {
    thing: Thing.WhispersOfAnUndyingGrudge,
    base: Rarity.Rare, note: "Spectro, Basic and Heavy Attack DMG up",
  },
  {
    thing: Thing.TheCraftOfEndlessInspiration,
    base: Rarity.Rare, note: "Electro Flare and Unison Response DMG up",
    aliases: ["Craft of Endless Inspiration"],
  },
  {
    thing: Thing.TheEchoesShatteringTheNight,
    base: Rarity.Rare, note: "Intro Fusion DMG, Basic Attack DMG +30%",
    aliases: ["Echoes Shattering the Night"],
  },
  {
    thing: Thing.JudgmentLostFlag,
    base: Rarity.Rare, note: "Intro: team Crit. DMG +40%",
    aliases: ["Judgement Lost Flag", "Judgment", "Judgement"],
  },
  {
    thing: Thing.AbsolverCaptainsSeal,
    base: Rarity.Rare, note: "Liberation: Basic Attack Crit. DMG, Skill cooldown cut",
    aliases: ["Absolver"],
  },

  {
    thing: Thing.SermonLostFlag,
    base: Rarity.Legendary, note: "Basic Attacks stack Basic Attack amplify",
    aliases: ["Sermon"],
  },
  {
    thing: Thing.HuntingLostFlag,
    base: Rarity.Legendary, note: "hits stack Heavy Attack amplify",
    aliases: ["Hunting"],
  },
  {
    thing: Thing.PlundererCaptainsSeal,
    base: Rarity.Uncommon, note: "HP regen, Electro burst on 6th heal",
    aliases: ["Plunderer"],
  },
  {
    thing: Thing.PilgrimCaptainsSeal,
    base: Rarity.Legendary, note: "Skill cuts Liberation cooldown and refunds Energy",
    aliases: ["Pilgrim"],
  },
  {
    thing: Thing.HymnToTheEnd,
    base: Rarity.Legendary, note: "Heavy Attack and Electro DMG amplified 50%",
  },
  {
    thing: Thing.TheClockOfDoomedFuture,
    base: Rarity.Legendary, note: "Tune Rupture DMG: team ATK and Crit. DMG +30%",
    aliases: ["Clock of Doomed Future"],
  },
  {
    thing: Thing.CradleThatHoldsTheVoid,
    base: Rarity.Legendary, note: "Ember on Negative Statuses, team DMG bonus",
    aliases: ["The Cradle That Holds the Void"],
  },
  {
    thing: Thing.TheWishWithHuskAlone,
    base: Rarity.Legendary, note: "Electro DMG taken +30%, Intro Electro boost",
    aliases: ["Wish with Husk Alone"],
  },
  {
    thing: Thing.TheSilenceAdriftOnTheWaves,
    base: Rarity.Legendary, note: "Tunability - Shifting: team ATK 30%, Crit. DMG 60%",
    aliases: ["Silence Adrift on the Waves"],
  },
  {
    thing: Thing.ThePaeanOfTheAzureHunt,
    base: Rarity.Legendary, note: "50% more Echo Skill DMG",
    aliases: ["Paean of the Azure Hunt"],
  },
  {
    thing: Thing.TheBondsThatBurstIntoLeaves,
    base: Rarity.Legendary, note: "Tune Concord - Shifting: team DMG +30%",
    aliases: ["Bonds That Burst into Leaves"],
  },

  {
    thing: Thing.TheBloodPactThatCorruptsToTheCore,
    base: Rarity.Legendary, note: "every 10 hits: Liberation DMG +120%",
    aliases: ["Blood Pact that Corrupts to the Core"],
  },
  {
    thing: Thing.TheRevelryThatUnveilsMysteries,
    base: Rarity.Legendary, note: "mid-air DMG amplified 55%",
    aliases: ["Revelry that Unveils Mysteries"],
  },
  {
    thing: Thing.TheCallThatComesFromALostLand,
    base: Rarity.Legendary, note: "Liberations stack team Resonance Skill DMG",
    aliases: ["Call that Comes from a Lost Land"],
  },
  {
    thing: Thing.TheWaveThatCleansesTheWorld,
    base: Rarity.Legendary, note: "Liberation grants stacking Spectro DMG Bonus",
    aliases: ["Wave that Cleanses the World"],
  },
  {
    thing: Thing.TheResolveThatBurnsForAllOrNothing,
    base: Rarity.Legendary, note: "Intro: team Liberation DMG Bonus +150%",
    aliases: ["Resolve that Burns for All or Nothing"],
  },
  {
    thing: Thing.InscriberLoneLightInTheLongNight,
    base: Rarity.Legendary, note: "DMG taken +15%, Tune Rupture +50%",
    aliases: ["Inscriber Lone Light in the Long Night", "Inscriber"],
  },
  {
    thing: Thing.HopebearerLoneLightInTheLongNight,
    base: Rarity.Legendary, note: "DMG taken +15%, more DMG vs Tune Strain",
    aliases: ["Hopebearer Lone Light in the Long Night", "Hopebearer"],
  },
  {
    thing: Thing.FabricatorLoneLightInTheLongNight,
    base: Rarity.Legendary, note: "DMG taken +15%, Echo Skill DMG +25%",
    aliases: ["Fabricator Lone Light in the Long Night", "Fabricator"],
  },
  {
    thing: Thing.SolacerLoneLightInTheLongNight,
    base: Rarity.Legendary, note: "DMG taken +15%, Negative Status DMG boost",
    aliases: ["Solacer Lone Light in the Long Night", "Solacer"],
  },
  {
    thing: Thing.TheFinaleThatFailsToReach,
    base: Rarity.Legendary, note: "kills stack team ATK +9%",
    aliases: ["Finale that Fails to Reach"],
  },

  // four seasons on the menu, and the game's own typo in its name ("Barreness")
  {
    thing: Thing.FrostlandsWhereBarrenessThrives,
    base: Rarity.Wuwillion, note: "30% more DMG vs Tune Shifting/Interfered",
    aliases: ["Frostlands Where Barrenness Thrives"],
  },
];
