import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const GAME_MODES: Entry[] = [
  {
    thing: Thing.TacticalHologram,
    base: Rarity.Uncommon,
    note: "boss challenge",
    members: [
      [Thing.Crownless], [Thing.TempestMephis], [Thing.InfernoRider], [Thing.ImpermanenceHeron],
      [Thing.FeilianBeringal], [Thing.Dreamless], [Thing.Hecate], [Thing.MourningAix], [Thing.FallacyOfNoReturn],
      [Thing.Lorelei], [Thing.SentryConstruct], [Thing.DragonOfDirge], [Thing.TheFalseSovereign], [Thing.LadyOfTheSea],
      [Thing.LionessOfGlory], [Thing.Fleurdelys], [Thing.Hyvatia], [Thing.ReactorHusk], [Thing.NamelessExplorer],
      [Thing.Sigillum], [Thing.MyriadSnareRustfireChassis], [Thing.CalamityEffigy, Rarity.Wuwillion],
      [Thing.NightmareKelpie],
      [Thing.DeniaEnemy], [Thing.DataSet], [Thing.ThousandPuppetPavilion],
    ],
  },
  {
    thing: Thing.TowerOfAdversity,
    base: Rarity.Common,
    members: [
      [Thing.Huanglong], [Thing.HazardRecord], [Thing.Astrite], [Thing.ShellCredit], [Thing.AdvancedEnergyCore],
      [Thing.AdvancedResonancePotion], [Thing.AdvancedSealedTube],
    ],
    aliases: ["TOA"],
  },

  // the permanent modes (prydwen, bluestacks, game8 guides; mode shops in encore.moe's items); events left out
  // each owns what every season of it gives (the 3.8 datamine's season reward and drop tables); a season owns its own
  {
    thing: Thing.WhimperingWastes,
    base: Rarity.Common,
    members: [
      [Thing.Astrite], [Thing.ShellCredit], [Thing.PremiumTuner], [Thing.PremiumEnergyCore],
      [Thing.PremiumResonancePotion], [Thing.PremiumSealedTube], [Thing.AdvancedEnergyCore],
      [Thing.AdvancedResonancePotion],
    ],
  },
  {
    thing: Thing.EndstateMatrix,
    base: Rarity.Common,
    members: [
      [Thing.EncryptedData], [Thing.Astrite], [Thing.ShellCredit], [Thing.PremiumTuner], [Thing.PremiumEnergyCore],
      [Thing.PremiumResonancePotion], [Thing.PremiumSealedTube], [Thing.Modifier],
    ],
    aliases: ["Matrix"],
  },
  {
    thing: Thing.IllusiveRealm,
    base: Rarity.Common,
  },

  { thing: Thing.DepthsOfIllusiveRealm, base: Rarity.Rare },

  {
    thing: Thing.BossChallenge,
    base: Rarity.Common,
    aliases: ["Bosses", "World Boss", "Field Boss", "Overlord Boss", "Boss Fights"],
  },
  {
    thing: Thing.TacetField,
    base: Rarity.Common,
    members: [[Thing.MorphableEcho]],
    aliases: ["Tacet Field Cleanup", "Tacet Fields", "Tacet Suppression"],
  },
  {
    thing: Thing.ForgeryChallenge,
    base: Rarity.Common,
    aliases: ["Forgery", "Forgeries", "Forgery Challenges", "Forgery Domain"],
  },
  { thing: Thing.PeaksOfPrestige, base: Rarity.Rare, note: "card duels", members: [[Thing.TokenOfRadiance]] },
  { thing: Thing.TacticalHologramCalamity, base: Rarity.Rare },

  { thing: Thing.TacticalHologramPhantomPain, base: Rarity.Legendary, members: [[Thing.TrialCoin]] },
  {
    thing: Thing.WeeklyChallenge,
    base: Rarity.Rare,
    members: [[Thing.WeeklyChallengeSupplyPack]],
    aliases: ["Weekly Boss", "Weekly Bosses", "Weeklies"],
  },
  { thing: Thing.NightmareNest, base: Rarity.Legendary, aliases: ["Nightmare Field"] },
  {
    thing: Thing.Fishing,
    base: Rarity.Uncommon,
    members: [[Thing.Rinascita], [Thing.RiccioliFisheryCoin]],
  },

  // the nests every map has, which no one calls a mode
  { thing: Thing.TacetDiscordNest, base: Rarity.Wuwillion },

  {
    thing: Thing.SimulationTraining,
    base: Rarity.Common,
    members: [[Thing.SynchroCoin]],
    aliases: ["Simulation Challenge", "Sim Training", "Simulation Training Ground"],
  },
  { thing: Thing.CoOp, base: Rarity.Common, aliases: ["Co-Op Mode", "Multiplayer"] },
];
