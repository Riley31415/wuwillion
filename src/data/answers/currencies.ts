import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { GameMode } from "./game-modes.js";
import { MapRegion } from "./map-regions.js";

/** the currencies, Convene and shop items */
export enum Currency {
  Astrite = "Astrite",
  Lunite = "Lunite",
  ShellCredit = "Shell Credit",
  RadiantTide = "Radiant Tide",
  LustrousTide = "Lustrous Tide",
  ForgingTide = "Forging Tide",
  AfterglowCoral = "Afterglow Coral",
  OscillatedCoral = "Oscillated Coral",
  IllusiveCoral = "Illusive Coral",
  HazardRecord = "Hazard Record",
  DataSet = "Data Set",
  WoodTexturedShard = "Wood-textured Shard",
  Monnaie = "Monnaie",
  DreamcatcherTide = "Dreamcatcher Tide",
  ShadowforgeTide = "Shadowforge Tide",
  VoucherOfReciprocalTides = "Voucher of Reciprocal Tides",
  Module = "Module",
  EncryptedData = "Encrypted Data",
  TokenOfRadiance = "Token of Radiance",
  TrialCoin = "Trial Coin",
  Waveplate = "Waveplate",
  SynchroCoin = "Synchro Coin",
  SparringCoin = "Sparring Coin",
  NightmarketToken = "Nightmarket Token",
  NamelessCoin = "Nameless Coin",
  StardockVoucher = "Stardock Voucher",
  RiccioliFisheryCoin = "Riccioli Fishery Coin",
}

export const CURRENCIES: Answer[] = [
  // encore.moe's live currency, Convene and shop items (region, mode and fishing shops; one-off events left out);
  // Waveplates spend like one
  { name: Currency.Astrite, base: Rarity.Common, tags: [] },
  { name: Currency.Lunite, base: Rarity.Common, tags: [] },
  { name: Currency.ShellCredit, base: Rarity.Common, tags: [] },

  { name: Currency.RadiantTide, base: Rarity.Common, tags: [] },
  { name: Currency.LustrousTide, base: Rarity.Common, tags: [] },
  { name: Currency.ForgingTide, base: Rarity.Rare, tags: [] },
  { name: Currency.AfterglowCoral, base: Rarity.Uncommon, tags: [] },
  { name: Currency.OscillatedCoral, base: Rarity.Common, tags: [] },

  { name: Currency.IllusiveCoral, base: Rarity.Rare, tags: [] },
  { name: Currency.HazardRecord, base: Rarity.Rare, tags: [[GameMode.TowerOfAdversity]] },
  { name: Currency.DataSet, base: Rarity.Rare, tags: [[GameMode.TacticalHologram]] },
  { name: Currency.WoodTexturedShard, base: Rarity.Rare, tags: [[MapRegion.Huanglong]] },
  { name: Currency.Monnaie, base: Rarity.Rare, tags: [[MapRegion.Rinascita]] },

  { name: Currency.DreamcatcherTide, base: Rarity.Legendary, tags: [] },
  { name: Currency.ShadowforgeTide, base: Rarity.Legendary, tags: [] },
  { name: Currency.VoucherOfReciprocalTides, base: Rarity.Legendary, tags: [] },
  { name: Currency.Module, base: Rarity.Legendary, tags: [[MapRegion.LahaiRoi]] },
  { name: Currency.EncryptedData, base: Rarity.Legendary, note: "the Endstate Matrix's", tags: [] },
  { name: Currency.TokenOfRadiance, base: Rarity.Legendary, note: "Peaks of Prestige", tags: [] },
  { name: Currency.TrialCoin, base: Rarity.Legendary, note: "Tactical Hologram: Phantom Pain", tags: [] },
  { name: Currency.Waveplate, base: Rarity.Uncommon, note: "stamina", tags: [] },

  { name: Currency.SynchroCoin, base: Rarity.Legendary, note: "Simulation Training", tags: [] },
  { name: Currency.SparringCoin, base: Rarity.Legendary, note: "the Skyworks", tags: [] },
  { name: Currency.NightmarketToken, base: Rarity.Legendary, note: "the Gilded Nightmarket", tags: [] },
  { name: Currency.NamelessCoin, base: Rarity.Legendary, tags: [] },
  { name: Currency.StardockVoucher, base: Rarity.Legendary, note: "the Stardock Market", tags: [] },

  { name: Currency.RiccioliFisheryCoin, base: Rarity.Wuwillion, tags: [] },
];
