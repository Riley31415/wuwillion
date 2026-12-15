import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const FACTIONS: Entry[] = [
  {
    thing: Thing.StartorchAcademyFaction, name: "Startorch Academy",
    base: Rarity.Common,
    members: [
      [Thing.Lucilla], [Thing.Aemeath], [Thing.Mornye], [Thing.Lynae], [Thing.LuukHerssen], [Thing.Chisa],
      [Thing.Lixian], [Thing.Sevi], [Thing.IRIS], [Thing.Warren], [Thing.Arman], [Thing.Mayo],
      [Thing.Lenie], [Thing.ProfessorSakya],
    ],
    aliases: ["Startorch"],
  },
  {
    thing: Thing.SpacetrekCollectiveFaction, name: "Spacetrek Collective", base: Rarity.Rare,
    members: [[Thing.Lucilla], [Thing.Mornye], [Thing.Dhalifa], [Thing.Rakosan]],
  },
  {
    thing: Thing.OrderOfTheDeepFaction, name: "Order of the Deep", base: Rarity.Common,
    members: [[Thing.Phoebe], [Thing.FenricoNpc], [Thing.Mya], [Thing.PriestAlessio], [Thing.Lenore]],
  },
  { thing: Thing.CourtOfSavantaeFaction, name: "Court of Savantae", base: Rarity.Elusive,
    aliases: ["Savantae"] },
  {
    thing: Thing.TheBlackShoresFaction, name: "the Black Shores",
    base: Rarity.Common,
    members: [
      [Thing.Shorekeeper], [Thing.Encore], [Thing.Galbrena], [Thing.Buling], [Thing.Camellya], [Thing.Aalto],
      [Thing.Rover], [Thing.Sumika],
      [Thing.Beatrice], [Thing.Monica], [Thing.KUKey], [Thing.Valentina], [Thing.Platya],
    ],
  },
  {
    thing: Thing.TheFractsidus,
    base: Rarity.Common,
    members: [
      [Thing.Phrolova], [Thing.Denia], [Thing.ScarNpc], [Thing.GrandArchitect], [Thing.Cristoforo],
      [Thing.Warren],
    ],
  },
  {
    thing: Thing.MidnightRangers, base: Rarity.Common,
    members: [
      [Thing.Jiyan], [Thing.Yangyang], [Thing.GeshuLin],
    ],
  },
  {
    thing: Thing.HuaxuAcademy,
    base: Rarity.Common,
    members: [[Thing.XiangliYao], [Thing.Baizhi], [Thing.Mortefi]],
    aliases: ["Jinzhou Huaxu Academy", "Huaxu"],
  },

  {
    thing: Thing.TheMontelliFamily,
    base: Rarity.Uncommon,
    members: [[Thing.Carlotta], [Thing.Zani], [Thing.Capollo]],
    aliases: ["Montelli", "Montellis"],
  },
  {
    thing: Thing.TheFisaliaFamily,
    base: Rarity.Uncommon,
    members: [[Thing.Cantarella]],
    aliases: ["Fisalia"],
  },
  {
    thing: Thing.TroupeOfFools,
    base: Rarity.Common,
    members: [[Thing.Brant], [Thing.Roccia], [Thing.Bardolino]],
    aliases: ["Fool's Troupe"],
  },
  { thing: Thing.MinistryOfDevelopment, base: Rarity.Rare, members: [[Thing.Taoqi]] },
  {
    thing: Thing.PublicSecurityBureau,
    base: Rarity.Common,
    members: [[Thing.Chixia], [Thing.Yinlin]],
    aliases: ["Jinzhou Patrollers", "Patrollers"],
  },

  { thing: Thing.GhostHounds, base: Rarity.Rare, members: [[Thing.Calcharo]] },
  { thing: Thing.LiondanceTroupe, base: Rarity.Rare, members: [[Thing.Lingyang]] },
  {
    thing: Thing.MinistryOfWar, base: Rarity.Rare,
    members: [
      [Thing.Qingxiao], [Thing.Yangyang], [Thing.Liangyu],
    ],
  },
  { thing: Thing.MinistryOfSentinelAffairs, base: Rarity.Rare, members: [[Thing.Suoming]] },
  {
    thing: Thing.ZhaomingCommerceGuild,
    base: Rarity.Rare,
    members: [[Thing.Suisui]],
    aliases: ["Commerce Guild"],
  },
  { thing: Thing.AverardoBank, base: Rarity.Rare, members: [[Thing.Zani]] },
  {
    thing: Thing.PioneerAssociation,
    base: Rarity.Rare,
    members: [[Thing.Lucilla], [Thing.Lucy], [Thing.Qingxiao], [Thing.Verina], [Thing.CMOSS]],
  },

  { thing: Thing.TenSealsCovenant, base: Rarity.Elusive, members: [[Thing.Suoming]] },
  { thing: Thing.InternalSecurityAgency, base: Rarity.Elusive, members: [[Thing.Qiuyuan]] },
  { thing: Thing.SpecialResponseForce, base: Rarity.Elusive, members: [[Thing.Hiyuki]] },
  { thing: Thing.RoyaTribe, base: Rarity.Elusive, members: [[Thing.Sigrika], [Thing.Minna], [Thing.Maja]] },
  { thing: Thing.ToccataFamily, base: Rarity.Elusive, members: [[Thing.Ciaccona]] },
  { thing: Thing.RabelleCollege, base: Rarity.Elusive, members: [[Thing.Aemeath]] },
  { thing: Thing.SeanceSociety, base: Rarity.Elusive, note: "the Dollmaker's" },
  { thing: Thing.MengzhouCityHall, base: Rarity.Elusive, members: [[Thing.Hsin]] },
  { thing: Thing.JinzhouCityHall, base: Rarity.Rare, members: [[Thing.Sanhua], [Thing.Changli], [Thing.Jinhsi]] },
  { thing: Thing.ClothoDoctorsAlliance, base: Rarity.Elusive, members: [[Thing.Lily]] },
  { thing: Thing.MinistryOfHolyRituals, base: Rarity.Elusive, members: [[Thing.Phoebe]] },
  { thing: Thing.OfficeOfLegacyTalismans, base: Rarity.Elusive, members: [[Thing.Hiyuki]] },
  { thing: Thing.TheSenate, base: Rarity.Elusive, note: "Septimont's" },
  { thing: Thing.DecreeCouncil, base: Rarity.Elusive, note: "Jinzhou's" },
  { thing: Thing.JusticeCommission, base: Rarity.Elusive, note: "Mingting's" },
  { thing: Thing.PhotographyFanClub, base: Rarity.Elusive, note: "a Startorch club" },
  // announced for 4.0 (Noisy Pixel, Dec 11)
  { thing: Thing.Goldrunners, base: Rarity.Elusive, note: "Sierra Buffalo's" },

  // the delivery company whose ads run through half the cast's stories, and whose Navigator is Lumi
  { thing: Thing.LolloLogistics, base: Rarity.Wuwillion, members: [[Thing.Lumi], [Thing.Maji]], aliases: ["Lollo"] },
  // the wiki's Category:Factions, Huanglong's and the New Federation's past the story's own
  { thing: Thing.Nethermancers, base: Rarity.Rare, members: [[Thing.Jingran]] },
  { thing: Thing.XuanfangWardens, base: Rarity.Rare, members: [[Thing.Qingxiao], [Thing.Yangyang]] },
  { thing: Thing.Exiles, base: Rarity.Rare },
  { thing: Thing.Censorate, base: Rarity.Elusive },
  { thing: Thing.ZhuojunAtelier, base: Rarity.Elusive, members: [[Thing.Jingran]] },
  { thing: Thing.MikoOfFlamingSakura, base: Rarity.Elusive, members: [[Thing.Hiyuki]] },
  { thing: Thing.MinistryOfForeignAffairs, base: Rarity.Elusive },
  { thing: Thing.HouseSilva, base: Rarity.Elusive },
  { thing: Thing.Celestials, base: Rarity.Elusive, members: [[Thing.Hsin]] },
  { thing: Thing.HeliodicSix, base: Rarity.Elusive },
  { thing: Thing.NovialleRegenerativeGroup, base: Rarity.Elusive },
  { thing: Thing.Cultivators, base: Rarity.Elusive },
  { thing: Thing.TetragonTemple, base: Rarity.Elusive },
  { thing: Thing.EphorsPalace, base: Rarity.Elusive },
  { thing: Thing.VulcanMining, base: Rarity.Elusive },
  { thing: Thing.BeastBeneath, base: Rarity.Elusive },
  { thing: Thing.AshridgeEnergy, base: Rarity.Elusive },
  { thing: Thing.CoLynch, base: Rarity.Elusive },
  { thing: Thing.HarmowayMedicine, base: Rarity.Elusive },
  { thing: Thing.PanovistaTransit, base: Rarity.Elusive },
  { thing: Thing.TriumphAvionics, base: Rarity.Elusive },
];
