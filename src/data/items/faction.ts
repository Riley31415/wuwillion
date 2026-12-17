import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { MapRegion } from "./map-region.js";
import { Version } from "./version.js";

export const Faction = things(Group.Faction, {
  StartorchAcademyFaction: ["Startorch Academy", [MapRegion.LahaiRoi], "Startorch"],
  OrderOfTheDeepFaction: ["Order of the Deep", [MapRegion.Rinascita]],
  TheBlackShoresFaction: ["the Black Shores", [MapRegion.TheBlackShores]],
  TheFractsidus: ["the Fractsidus"],
  MidnightRangers: ["Midnight Rangers", [MapRegion.Huanglong]],
  HuaxuAcademy: ["Huaxu Academy", [MapRegion.Huanglong], "Jinzhou Huaxu Academy", "Huaxu"],
  TroupeOfFools: ["Troupe of Fools", [MapRegion.Rinascita], "Fool's Troupe"],
  PublicSecurityBureau: ["Public Security Bureau", [MapRegion.Huanglong], "Jinzhou Patrollers", "Patrollers"],
  ...rarity(Rarity.Uncommon, {
    TheMontelliFamily: ["The Montelli Family", [MapRegion.Rinascita], "Montelli", "Montellis"],
    TheFisaliaFamily: ["The Fisalia Family", [MapRegion.Rinascita], "Fisalia"],
  }),
  ...rarity(Rarity.Rare, {
    SpacetrekCollectiveFaction: ["Spacetrek Collective", [MapRegion.LahaiRoi]],
    MinistryOfDevelopment: ["Ministry of Development", [MapRegion.Huanglong]],
    GhostHounds: ["Ghost Hounds"],
    LiondanceTroupe: ["Liondance Troupe", [MapRegion.Huanglong]],
    MinistryOfWar: ["Ministry of War", [MapRegion.Mengzhou]],
    MinistryOfSentinelAffairs: ["Ministry of Sentinel Affairs", [MapRegion.Mengzhou]],
    ZhaomingCommerceGuild: ["Zhaoming Commerce Guild", [MapRegion.Mengzhou], "Commerce Guild"],
    AverardoBank: ["Averardo Bank", [MapRegion.Rinascita]],
    PioneerAssociation: ["Pioneer Association"],
    JinzhouCityHall: ["Jinzhou City Hall", [MapRegion.Huanglong]],
    // the wiki's Category:Factions, Huanglong's and the New Federation's past the story's own
    Nethermancers: ["Nethermancers"],
    XuanfangWardens: ["Xuanfang Wardens"],
    Exiles: ["Exiles"],
  }),
  ...rarity(Rarity.Elusive, {
    CourtOfSavantaeFaction: ["Court of Savantae", [MapRegion.Huanglong], "Savantae"],
    TenSealsCovenant: ["Ten Seals Covenant", [MapRegion.Mengzhou]],
    InternalSecurityAgency: ["Internal Security Agency", [MapRegion.Huanglong]],
    SpecialResponseForce: ["Special Response Force", [MapRegion.Ashinohara]],
    RoyaTribe: ["Roya Tribe", [MapRegion.LahaiRoi]],
    ToccataFamily: ["Toccata Family", [MapRegion.Rinascita]],
    RabelleCollege: ["Rabelle College", [MapRegion.LahaiRoi]],
    SeanceSociety: ["Séance Society", [], { note: "the Dollmaker's" }],
    MengzhouCityHall: ["Mengzhou City Hall", [MapRegion.Mengzhou]],
    ClothoDoctorsAlliance: ["Clotho Doctors Alliance", [MapRegion.TheNewFederation]],
    MinistryOfHolyRituals: ["Ministry of Holy Rituals", [MapRegion.Rinascita]],
    OfficeOfLegacyTalismans: ["Office of Legacy Talismans", [MapRegion.Ashinohara]],
    TheSenate: ["the Senate", [MapRegion.Septimont], { note: "Septimont's" }],
    DecreeCouncil: ["Decree Council", [MapRegion.Huanglong], { note: "Jinzhou's" }],
    JusticeCommission: ["Justice Commission", [MapRegion.Huanglong], { note: "Mingting's" }],
    PhotographyFanClub: ["Photography Fan Club", [MapRegion.LahaiRoi], { note: "a Startorch club" }],
    // announced for 4.0 (Noisy Pixel, Dec 11)
    Goldrunners: ["Goldrunners", [Version.V4_0], { note: "Sierra Buffalo's" }],
    Censorate: ["Censorate"],
    ZhuojunAtelier: ["Zhuojun Atelier"],
    MikoOfFlamingSakura: ["Miko of Flaming Sakura"],
    MinistryOfForeignAffairs: ["Ministry of Foreign Affairs"],
    HouseSilva: ["House Silva"],
    Celestials: ["Celestials"],
    HeliodicSix: ["Heliodic Six"],
    NovialleRegenerativeGroup: ["Novialle Regenerative Group"],
    Cultivators: ["Cultivators"],
    TetragonTemple: ["Tetragon Temple"],
    EphorsPalace: ["Ephor's Palace"],
    VulcanMining: ["Vulcan Mining"],
    BeastBeneath: ["Beast Beneath"],
    AshridgeEnergy: ["Ashridge Energy"],
    CoLynch: ["CoLynch"],
    HarmowayMedicine: ["Harmoway Medicine"],
    PanovistaTransit: ["Panovista Transit"],
    TriumphAvionics: ["Triumph Avionics"],
  }),
  ...rarity(Rarity.Wuwillion, {
    // the delivery company whose ads run through half the cast's stories, and whose Navigator is Lumi
    LolloLogistics: ["Lollo Logistics", [MapRegion.Huanglong], "Lollo"],
  }),
});
