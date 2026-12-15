import type { Entry, Member } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";
import { LUNITE_PURCHASES } from "./lunite-purchases.js";

// each currency owns what it buys
const OSCILLATED_MATERIALS: Thing[] = [
  Thing.PremiumResonancePotion, Thing.PremiumEnergyCore, Thing.PremiumSealedTube, Thing.PremiumTuner,
  Thing.LFWhisperinCore, Thing.MFWhisperinCore, Thing.AdvancedResonancePotion, Thing.AdvancedEnergyCore,
  Thing.AdvancedSealedTube, Thing.LFHowlerCore, Thing.MFHowlerCore, Thing.LFPolygonCore, Thing.MFPolygonCore,
  Thing.LFTidalResiduum, Thing.MFTidalResiduum, Thing.CrudeRing, Thing.BasicRing, Thing.Modifier, Thing.Transducer,
];
const ABYSSAL = [Thing.MalleableEliteClassEcho, Thing.RustyIronCase];
// the dishes Bouton de Rose sells the recipes of
const ABYSSAL_RECIPES = [Thing.EveryFlavorBelllessCrab, Thing.WineBrewedOctopusClam, Thing.RiccioliSaltBakedFish];
// the 3.4 collab shop's
const ILLUSIVE = [Thing.Waveband, Thing.DreamcatcherTide, Thing.ShadowforgeTide, Thing.TheDavidMartinezChatBubble,
  Thing.IMissYouAllTheTime, Thing.WeeklyChallengeSupplyPack, Thing.ForgerySupply];
const own = (things: Thing[]): [Thing][] => things.map((t) => [t]);

export const CURRENCIES: Entry[] = [
  // encore.moe's live currency, Convene and shop items (region, mode and fishing shops; one-off events left out);
  // Waveplates spend like one
  {
    thing: Thing.Astrite, base: Rarity.Common, note: "the premium currency, for pulls and Waveplate refills",
    members: own([Thing.RadiantTide, Thing.LustrousTide, Thing.ForgingTide, Thing.Waveplate]),
  },
  {
    thing: Thing.Lunite, base: Rarity.Common, note: "bought with real money, traded 1:1 for Astrite",
    members: own([Thing.Astrite, ...LUNITE_PURCHASES]),
  },
  { thing: Thing.ShellCredit, base: Rarity.Common, note: "the everyday money, for levelling and shops" },

  { thing: Thing.RadiantTide, base: Rarity.Common, note: "a limited Convene pull" },
  { thing: Thing.LustrousTide, base: Rarity.Common, note: "a standard Convene pull" },
  { thing: Thing.ForgingTide, base: Rarity.Rare, note: "a weapon Convene pull" },
  {
    thing: Thing.AfterglowCoral, base: Rarity.Uncommon, note: "from 5★ and 4★ pulls",
    // the wiki.gg page's Uses
    members: own([Thing.RadiantTide, Thing.ForgingTide, Thing.LustrousTide, Thing.Waveband, Thing.PremiumTuner]),
  },
  {
    thing: Thing.OscillatedCoral, base: Rarity.Common, note: "from a 4★ or 3★ pull",
    members: own([Thing.ShellCredit, Thing.RadiantTide, Thing.LustrousTide, Thing.ForgingTide, Thing.Youhu, Thing.Lumi,
      Thing.PhantomGlommoth, ...OSCILLATED_MATERIALS]),
  },

  { thing: Thing.IllusiveCoral, base: Rarity.Rare, note: "the 3.4 collab shop's", members: own(ILLUSIVE) },
  { thing: Thing.HazardRecord, base: Rarity.Rare },
  { thing: Thing.DataSet, base: Rarity.Rare },
  { thing: Thing.WoodTexturedShard, base: Rarity.Rare },
  { thing: Thing.Monnaie, base: Rarity.Rare },

  { thing: Thing.DreamcatcherTide, base: Rarity.Legendary, note: "a collab Convene pull" },
  { thing: Thing.ShadowforgeTide, base: Rarity.Legendary, note: "a collab weapon Convene pull" },
  { thing: Thing.VoucherOfReciprocalTides, base: Rarity.Legendary },
  { thing: Thing.Module, base: Rarity.Legendary },
  { thing: Thing.EncryptedData, base: Rarity.Legendary, note: "the Endstate Matrix's" },
  { thing: Thing.TokenOfRadiance, base: Rarity.Legendary },
  { thing: Thing.TrialCoin, base: Rarity.Legendary },
  // what its rewards are claimed with (the 3.8 data's exchangereward cost, item 5)
  {
    thing: Thing.Waveplate, base: Rarity.Uncommon, note: "stamina",
    members: [
      [
        Thing.FantasiesOfTheThousandGateways, undefined,
        "Remnant Crystal: Tacet Field rewards at their cost, 2 free a week",
      ],
      [Thing.IllusiveRealm, undefined, "Thousand Gateways' Remnant Crystal"],
      [Thing.BossChallenge, undefined, "60 Waveplates: Overlord and Calamity bosses' ascension materials"],
      [Thing.TacetField, undefined, "60 Waveplates: Echoes, Tuners, Sealed Tubes"],
      [Thing.ForgeryChallenge, undefined, "40 Waveplates: weapon and skill materials"],
      [Thing.WeeklyChallenge, undefined, "60 Waveplates, 3 claims a week"],
      [Thing.SimulationTraining, undefined, "40 Waveplates: EXP and Shell Credits"],
      [Thing.GladiatorsPortrait, Rarity.Wuwillion], [Thing.SparringGround], [Thing.B1NGO],
    ],
  },

  { thing: Thing.SynchroCoin, base: Rarity.Legendary, note: "Simulation Training's" },
  { thing: Thing.SparringCoin, base: Rarity.Legendary, note: "the Skyworks" },
  { thing: Thing.NightmarketToken, base: Rarity.Legendary },
  { thing: Thing.NamelessCoin, base: Rarity.Legendary },
  { thing: Thing.StardockVoucher, base: Rarity.Legendary, note: "the Stardock Market" },
  { thing: Thing.AbyssalCoral, base: Rarity.Legendary, note: "Bouton de Rose",
    members: [...own(ABYSSAL), ...ABYSSAL_RECIPES.map((t): Member => [t, undefined, "its recipe"])],
  },

  { thing: Thing.RiccioliFisheryCoin, base: Rarity.Wuwillion },
  // mode and event currencies (the wiki's currency navbox)
  { thing: Thing.PrestigePoint, base: Rarity.Rare, note: "Peaks of Prestige" },
  { thing: Thing.SacredSalt, base: Rarity.Legendary, note: "Fabricatorium of the Deep" },
  { thing: Thing.MatrixCrystal, base: Rarity.Legendary, note: "Virtual Crisis" },
  { thing: Thing.LolloStamp, base: Rarity.Legendary, note: "Lollo Campaign" },
  { thing: Thing.DreamlandBadge, base: Rarity.Legendary, note: "Phantasma Dreamland" },
  { thing: Thing.PalaceLantern, base: Rarity.Legendary, note: "event" },
  { thing: Thing.AdventureLog, base: Rarity.Legendary, note: "event" },
  { thing: Thing.IllusiveSpecimen, base: Rarity.Legendary, note: "Depths of Illusive Realm" },
  { thing: Thing.PreparationCredits, base: Rarity.Legendary, note: "event" },
  { thing: Thing.SimulationData, base: Rarity.Legendary, note: "event" },
  { thing: Thing.OperationFund, base: Rarity.Legendary, note: "event" },
  { thing: Thing.TDSlayerCoupon, base: Rarity.Legendary, note: "event" },
  { thing: Thing.Wish, base: Rarity.Legendary, note: "event" },
];
