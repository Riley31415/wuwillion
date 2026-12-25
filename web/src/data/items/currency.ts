import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { Version } from "./version.js";

// its things named as parents by others of it come first
const Currency1 = things(Group.Currency, {
  // what the store sells for money names it, a bundle or a paid cosmetic; it came in no version, as the game's own did
  RealMoney: ["Real Money", [], "Dollars", "USD", "Cash", "Euro", "Yen", "Yuan"],
  Lunite: ["Lunite", [Version.V1_0], { note: "bought in top-ups, traded 1:1 for Astrite" }],
  OscillatedCoral: ["Oscillated Coral", [Version.V1_0], "Coral", "Corals", { note: "from a 4★ or 3★ pull" }],
  ...rarity(Rarity.Uncommon, {
    AfterglowCoral: ["Afterglow Coral", [Version.V1_0], { note: "from 5★ and 4★ pulls" }],
  }),
  ...rarity(Rarity.Rare, {
    IllusiveCoral: ["Illusive Coral", [Version.V3_4], { note: "the Cyberpunk collab shop's" }],
    HazardRecord: ["Hazard Record", [Version.V1_0], { note: "Tower of Adversity" }],
    DataSet: ["Data Set", [Version.V1_0], { note: "Tactical Hologram" }],
    WoodTexturedShard: ["Wood-textured Shard", [Version.V1_0], "Wooden Shard",
      { note: "found in Huanglong, for the Souvenir Store" }],
    Monnaie: ["Monnaie", [Version.V2_0], { note: "found in Ragunna, for Averardo Bank" }],
    Module: ["Module", [Version.V3_0], { note: "earned exploring Lahai-Roi" }],
    VoucherOfReciprocalTides: ["Voucher of Reciprocal Tides", [Version.V1_0],
      { note: "mailed to players, for a standard 5★ Resonator of their choice" }],
    // mode and event currencies (the wiki's currency navbox)
    PrestigePoint: ["Prestige Point", [Version.V2_4], { note: "Peaks of Prestige" }],
  }),
  ...rarity(Rarity.Elusive, {
    EncryptedData: ["Encrypted Data", [Version.V3_2], { note: "the Endstate Matrix's" }],
    TokenOfRadiance: ["Token of Radiance", [Version.V2_4], { note: "Peaks of Prestige rewards" }],
    TrialCoin: ["Trial Coin", [Version.V2_0], { note: "Tactical Hologram: Phantom Pain" }],
    SynchroCoin: ["Synchro Coin", [Version.V3_0], { note: "Simulation Training's" }],
    SparringCoin: ["Sparring Coin", [Version.V3_5], { note: "Tactical Hologram: Sparring" }],
    NightmarketToken: ["Nightmarket Token", [Version.V2_3], { note: "the Gilded Nightmarket" }],
    NamelessCoin: ["Nameless Coin", [Version.V2_1], { note: "fished up in the Riccioli Islands" }],
    StardockVoucher: ["Stardock Voucher", [Version.V3_3], { note: "Star Bouncing, for its Stardock Market" }],
    OldBottleCap: ["Old Bottle Cap", [Version.V4_0], "Bottle Cap", { note: "the Collector in Old Eden" }],
    AbyssalCoral: ["Abyssal Coral", [Version.V2_1], { note: "Bouton de Rose" }],
    SacredSalt: ["Sacred Salt", [Version.V2_5], { note: "Fabricatorium of the Deep" }],
    MatrixCrystal: ["Matrix Crystal", [Version.V2_2], { note: "Virtual Crisis" }],
    LolloStamp: ["Lollo Stamp", [Version.V1_1], { note: "Lollo Campaign" }],
    DreamlandBadge: ["Dreamland Badge", [Version.V2_5], { note: "Phantasma Dreamland" }],
    PalaceLantern: ["Palace Lantern", [Version.V1_2], { note: "Moon-Chasing Festival" }],
    AdventureLog: ["Adventure Log", [Version.V1_4], { note: "Beyond the Waves" }],
    IllusiveSpecimen: ["Illusive Specimen", [Version.V1_0], { note: "Depths of Illusive Realm" }],
    PreparationCredits: ["Preparation Credits", [Version.V1_2], { note: "Moon-Chasing Festival, spent on Wishes" }],
    SimulationData: ["Simulation Data", [Version.V2_7], { note: "Lament Recon: Solaris Soldier" }],
    OperationFund: ["Operation Fund", [Version.V1_2], { note: "Moon-Chasing Festival, spent on building" }],
    TDSlayerCoupon: ["\"TD Slayer\" Coupon", [Version.V2_6], { note: "Tidal Defense Simulator" }],
    Wish: ["Wish", [Version.V1_2], { note: "a fulfilled Wish Tag at the Moon-Chasing Festival" }],
    // event ones; past the first, the wiki's list lacks them (the 4.0 iteminfo)
    ConstableToken: ["Constable Token", [Version.V3_5], { note: "the Yard Exchange" }],
    ServiceCredit: ["Service Credit", [Version.V3_0], { note: "rebuilding the Spacetrek Observatory" }],
    StarfallCoin: ["Starfall Coin", [Version.V3_1], { note: "Forever Fest" }],
    LolloVoucher: ["Lollo Voucher", [Version.V3_1], { note: "Where Stars Cascade Down" }],
    LumenCoin: ["Lumen Coin", [Version.V3_3], { note: "Startorch Academy's, for scientific expeditions" }],
    Spindrift: ["Spindrift", [Version.V3_3], { note: "Bountiful Waves" }],
    CredChip: ["CredChip", [Version.V3_4], { note: "the Cyberpunk collab's" }],
    PullTabs: ["Pull Tabs", [Version.V3_4], "Pull Tab", { note: "the AI Variety Store in Somnoire: Night City" }],
    OpCredit: ["Op Credit", [Version.V3_5], { note: "Lament Recon: Tacet Crisis" }],
    ShowCoin: ["Show Coin", [Version.V3_7], { note: "chocolate in gold wrappers, for the Backstage Store" }],
    RiceDango: ["Rice Dango", [Version.V2_8], { note: "Honami City" }],
    FirstAnniversaryCoin: ["1st Anniversary Coin", [Version.V2_3], "First Anniversary Coin", "Anniversary Coin",
      "Anni Coin", { note: "Second Coming of Solaris" }],
    SecondAnniversaryCoin: ["2nd Anniversary Coin", [Version.V3_3], "Second Anniversary Coin", "Anniversary Coin",
      "Anni Coin", { note: "Second Coming of Solaris" }],
  }),
  ...rarity(Rarity.Wuwillion, {
    RiccioliFisheryCoin: ["Riccioli Fishery Coin", [Version.V2_1], "Fishing Coin",
      { note: "earned fishing in the Riccioli Islands" }],
  }),
});

const Currency2 = things(Group.Currency, {
  // encore.moe's live currency, Convene and shop items (region, mode, fishing and event shops); Waveplates spend like
  // one
  Astrite: ["Astrite", [Currency1.Lunite, Version.V1_0],
    { note: "the premium currency, for pulls and Waveplate refills" }],
  ShellCredit: ["Shell Credit", [Currency1.OscillatedCoral, Version.V1_0], "Credit", "Credits", "Shells",
    { note: "the everyday money, for levelling and shops" }],
  ...rarity(Rarity.Rare, {
    DreamcatcherTide: ["Dreamcatcher Tide", [Currency1.IllusiveCoral, Version.V3_4], { note: "a collab Convene pull" }],
    ShadowforgeTide: ["Shadowforge Tide", [Currency1.IllusiveCoral, Version.V3_4],
      { note: "a collab weapon Convene pull" }],
  }),
}, Currency1);

export const Currency = things(Group.Currency, {
  // the wiki.gg page's Uses
  RadiantTide: ["Radiant Tide", [Currency2.Astrite, Currency2.AfterglowCoral, Currency2.OscillatedCoral, Version.V1_0],
    "Tide", "Tides", "Limited Pulls", "Pulls", "Pull", "Yellow Tide", "Yellow Tides",
    { note: "a limited Convene pull" }],
  LustrousTide: ["Lustrous Tide", [Currency2.Astrite, Currency2.AfterglowCoral, Currency2.OscillatedCoral,
    Version.V1_0], "Tide", "Tides", "Blue Tide", "Blue Tides", "Standard Tide", "Standard Tides", "Standard Pulls",
    "Permanent Tide", "Pulls", "Pull", { note: "a standard Convene pull" }],
  ...rarity(Rarity.Uncommon, {
    // what its rewards are claimed with (the 3.8 data's exchangereward cost, item 5)
    Waveplate: ["Waveplate", [Currency2.Astrite, Version.V1_0], "Plates", "Plate", "Stamina", { note: "stamina" }],
  }),
  ...rarity(Rarity.Rare, {
    ForgingTide: ["Forging Tide", [Currency2.Astrite, Currency2.AfterglowCoral, Currency2.OscillatedCoral,
      Version.V1_0], "Weapon Tide", "Weapon Tides", "Weapon Pull", "Weapon Pulls", { note: "a weapon Convene pull" }],
  }),
}, Currency2);
