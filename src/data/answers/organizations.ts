import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { MapRegion } from "./map-regions.js";
import { Resonator } from "./resonators.js";
import { Version } from "./version-numbers.js";

/** the factions and organizations */
export enum Organization {
  LaGuardia = "La Guardia",
  StartorchAcademy = "Startorch Academy",
  SpacetrekCollective = "Spacetrek Collective",
  OrderOfTheDeep = "Order of the Deep",
  CourtOfSavantae = "Court of Savantae",
  TheBlackShores = "the Black Shores",
  TheFractsidus = "the Fractsidus",
  MidnightRangers = "Midnight Rangers",
  HuaxuAcademy = "Huaxu Academy",
  TheMontelliFamily = "The Montelli Family",
  TheFisaliaFamily = "The Fisalia Family",
  TroupeOfFools = "Troupe of Fools",
  MinistryOfDevelopment = "Ministry of Development",
  PublicSecurityBureau = "Public Security Bureau",
  GhostHounds = "Ghost Hounds",
  LiondanceTroupe = "Liondance Troupe",
  MinistryOfWar = "Ministry of War",
  MinistryOfSentinelAffairs = "Ministry of Sentinel Affairs",
  ZhaomingCommerceGuild = "Zhaoming Commerce Guild",
  AverardoBank = "Averardo Bank",
  PioneerAssociation = "Pioneer Association",
  TenSealsCovenant = "Ten Seals Covenant",
  InternalSecurityAgency = "Internal Security Agency",
  SpecialResponseForce = "Special Response Force",
  RoyaTribe = "Roya Tribe",
  ToccataFamily = "Toccata Family",
  RabelleCollege = "Rabelle College",
  SeanceSociety = "Séance Society",
  MengzhouCityHall = "Mengzhou City Hall",
  ClothoDoctorsAlliance = "Clotho Doctors Alliance",
  MinistryOfHolyRituals = "Ministry of Holy Rituals",
  OfficeOfLegacyTalismans = "Office of Legacy Talismans",
  TheSenate = "the Senate",
  DecreeCouncil = "Decree Council",
  JusticeCommission = "Justice Commission",
  PhotographyFanClub = "Photography Fan Club",
  Goldrunners = "Goldrunners",
  LolloLogistics = "Lollo Logistics",
}

export const ORGANIZATIONS: Answer[] = [
  { name: Organization.LaGuardia, base: Rarity.Legendary, tags: [] },
  {
    name: Organization.StartorchAcademy,
    base: Rarity.Common,
    tags: [[MapRegion.LahaiRoi, Rarity.Uncommon]],
    aliases: ["Startorch"],
  },
  { name: Organization.SpacetrekCollective, base: Rarity.Rare, tags: [[MapRegion.LahaiRoi]] },
  { name: Organization.OrderOfTheDeep, base: Rarity.Common, tags: [[MapRegion.Rinascita, Rarity.Legendary]] },
  { name: Organization.CourtOfSavantae, base: Rarity.Legendary, tags: [[MapRegion.Huanglong]], aliases: ["Savantae"] },
  {
    name: Organization.TheBlackShores,
    base: Rarity.Common,
    tags: [
      [Resonator.Shorekeeper], [Resonator.Encore], [Resonator.Galbrena], [Resonator.Buling], [Resonator.Camellya],
      [Resonator.Aalto],
    ],
  },
  {
    name: Organization.TheFractsidus,
    base: Rarity.Common,
    note: "and Scar",
    tags: [[Resonator.Phrolova], [Resonator.Denia]],
  },
  { name: Organization.MidnightRangers, base: Rarity.Common, tags: [[Resonator.Jiyan], [Resonator.Yangyang]] },
  {
    name: Organization.HuaxuAcademy,
    base: Rarity.Common,
    tags: [[Resonator.XiangliYao], [Resonator.Baizhi], [Resonator.Mortefi]],
    aliases: ["Jinzhou Huaxu Academy", "Huaxu"],
  },

  {
    name: Organization.TheMontelliFamily,
    base: Rarity.Uncommon,
    tags: [[Resonator.Carlotta], [Resonator.Zani]],
    aliases: ["Montelli", "Montellis"],
  },
  {
    name: Organization.TheFisaliaFamily,
    base: Rarity.Rare,
    tags: [[Resonator.Cantarella, Rarity.Uncommon]],
    aliases: ["Fisalia"],
  },
  {
    name: Organization.TroupeOfFools,
    base: Rarity.Common,
    tags: [[Resonator.Brant, Rarity.Uncommon], [Resonator.Roccia, Rarity.Uncommon]],
    aliases: ["Fool's Troupe"],
  },
  { name: Organization.MinistryOfDevelopment, base: Rarity.Rare, tags: [[Resonator.Taoqi, Rarity.Uncommon]] },
  {
    name: Organization.PublicSecurityBureau,
    base: Rarity.Common,
    tags: [[Resonator.Chixia, Rarity.Uncommon], [Resonator.Yinlin, Rarity.Uncommon]],
    aliases: ["Jinzhou Patrollers", "Patrollers"],
  },

  { name: Organization.GhostHounds, base: Rarity.Rare, tags: [[Resonator.Calcharo]] },
  { name: Organization.LiondanceTroupe, base: Rarity.Rare, tags: [[Resonator.Lingyang]] },
  { name: Organization.MinistryOfWar, base: Rarity.Rare, tags: [[Resonator.Qingxiao], [Resonator.YangyangXuanling]] },
  { name: Organization.MinistryOfSentinelAffairs, base: Rarity.Rare, tags: [[Resonator.Suoming]] },
  {
    name: Organization.ZhaomingCommerceGuild,
    base: Rarity.Rare,
    tags: [[Resonator.Suisui]],
    aliases: ["Commerce Guild"],
  },
  { name: Organization.AverardoBank, base: Rarity.Rare, tags: [[Resonator.Zani]] },
  {
    name: Organization.PioneerAssociation,
    base: Rarity.Rare,
    tags: [[Resonator.Lucilla], [Resonator.Lucy], [Resonator.Qingxiao]],
  },

  { name: Organization.TenSealsCovenant, base: Rarity.Legendary, tags: [[Resonator.Suoming]] },
  { name: Organization.InternalSecurityAgency, base: Rarity.Legendary, tags: [[Resonator.Qiuyuan]] },
  { name: Organization.SpecialResponseForce, base: Rarity.Legendary, tags: [[Resonator.Hiyuki]] },
  { name: Organization.RoyaTribe, base: Rarity.Legendary, tags: [[Resonator.Sigrika]] },
  { name: Organization.ToccataFamily, base: Rarity.Legendary, tags: [[Resonator.Ciaccona]] },
  { name: Organization.RabelleCollege, base: Rarity.Legendary, tags: [[Resonator.Aemeath]] },
  { name: Organization.SeanceSociety, base: Rarity.Legendary, note: "the Dollmaker's", tags: [] },
  { name: Organization.MengzhouCityHall, base: Rarity.Legendary, tags: [[Resonator.Hsin]] },

  { name: Organization.ClothoDoctorsAlliance, base: Rarity.Legendary, tags: [[Resonator.Lily]] },
  { name: Organization.MinistryOfHolyRituals, base: Rarity.Legendary, tags: [[Resonator.Phoebe]] },
  { name: Organization.OfficeOfLegacyTalismans, base: Rarity.Legendary, tags: [[Resonator.Hiyuki]] },
  { name: Organization.TheSenate, base: Rarity.Legendary, note: "Septimont's", tags: [] },
  { name: Organization.DecreeCouncil, base: Rarity.Legendary, note: "Jinzhou's", tags: [] },
  { name: Organization.JusticeCommission, base: Rarity.Legendary, note: "Mingting's", tags: [] },
  { name: Organization.PhotographyFanClub, base: Rarity.Legendary, note: "a Startorch club", tags: [] },
  // announced for 4.0 (Noisy Pixel, Dec 11)
  { name: Organization.Goldrunners, base: Rarity.Legendary, note: "Sierra Buffalo's", tags: [[Version.V4_0]] },

  // the delivery company whose ads run through half the cast's stories, and whose Navigator is Lumi
  { name: Organization.LolloLogistics, base: Rarity.Wuwillion, tags: [[Resonator.Lumi]], aliases: ["Lollo"] },
];
