import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// each weapon type, owning its weapons, their projections and the Resonators who use it
export const WEAPON_TYPES: Entry[] = [
  {
    thing: Thing.Broadblade,
    members: [
      [Thing.Lupa], [Thing.Mornye], [Thing.Jingran], [Thing.Augusta], [Thing.Calcharo], [Thing.Lumi], [Thing.Jiyan],
      [Thing.Jinhsi], [Thing.Chisa], [Thing.Taoqi], [Thing.Discord], [Thing.HeliosCleaver], [Thing.Autumntrace],
      [Thing.BroadbladeNo41], [Thing.WaningRedshift], [Thing.MeditationsOnMercy], [Thing.AureateZenith],
      [Thing.DauntlessEvernight], [Thing.VerdantSummit], [Thing.AgesOfHarvest], [Thing.ThunderflareDominion],
      [Thing.WildfireMark], [Thing.Kumokiri], [Thing.StarfieldCalibrator], [Thing.ThousandfoldDeliverance],
      [Thing.LustrousRazor], [Thing.RadianceCleaver], [Thing.BroadbladeOfNight], [Thing.BroadbladeOfVoyager],
      [Thing.GuardianBroadblade], [Thing.TyroBroadblade], [Thing.TrainingBroadblade], [Thing.OriginiteTypeI],
      [Thing.BeguilingMelody], [Thing.ProjectionPeachBlossom], [Thing.ProjectionFormlessBroadblade],
    ],
  },
  {
    thing: Thing.Sword,
    members: [
      [Thing.Sanhua], [Thing.Hiyuki], [Thing.Changli], [Thing.Brant], [Thing.Aemeath], [Thing.RoverElectro],
      [Thing.Suoming], [Thing.RoverAero], [Thing.Cartethyia], [Thing.YangyangAero], [Thing.Qiuyuan, Rarity.Wuwillion],
      [Thing.Qingxiao],
      [Thing.RoverSpectro], [Thing.Camellya], [Thing.RoverHavoc], [Thing.Danjin], [Thing.YangyangXuanling],
      [Thing.Overture], [Thing.LunarCutter], [Thing.CommandoOfConviction], [Thing.Lumingloss], [Thing.SwordNo18],
      [Thing.EndlessCollapse], [Thing.FablesOfWisdom], [Thing.FeatherEdge], [Thing.SomnoireAnchor], [Thing.RedSpring],
      [Thing.BlazingBrilliance], [Thing.DefiersThorn], [Thing.UnflickeringValor], [Thing.EverbrightPolestar],
      [Thing.EmeraldSentence], [Thing.Frostburn], [Thing.AzureOath], [Thing.GlintOfClouds], [Thing.UnspokenRue],
      [Thing.BloodpactsPledge], [Thing.EmeraldOfGenesis], [Thing.LaserShearer, Rarity.Wuwillion], [Thing.SwordOfNight],
      [Thing.SwordOfVoyager], [Thing.GuardianSword], [Thing.TyroSword], [Thing.TrainingSword], [Thing.OriginiteTypeII],
      [Thing.ProjectionBladeOfAThousandArts], [Thing.ProjectionSomnoireAnchor], [Thing.ProjectionFormlessSword],
    ],
  },
  {
    thing: Thing.Pistols,
    members: [
      [Thing.Carlotta], [Thing.Mortefi], [Thing.Galbrena], [Thing.Chixia], [Thing.Rebecca], [Thing.Ciaccona],
      [Thing.Aalto], [Thing.Lucielle], [Thing.Lucy], [Thing.Lynae], [Thing.Lily], [Thing.Cadenza], [Thing.Novaburst],
      [Thing.Thunderbolt], [Thing.PistolsNo26], [Thing.UndyingFlame], [Thing.RelativisticJet],
      [Thing.RomanceInFarewell], [Thing.SolarFlame], [Thing.TheLastDance], [Thing.WoodlandAria], [Thing.LuxAndUmbra],
      [Thing.SpectrumBlaster], [Thing.SkullThrasher], [Thing.SpectralTrigger], [Thing.Lullaby], [Thing.StaticMist],
      [Thing.PhasicHomogenizer], [Thing.PistolsOfNight], [Thing.PistolsOfVoyager], [Thing.GuardianPistols],
      [Thing.TyroPistols], [Thing.TrainingPistols], [Thing.OriginiteTypeIII], [Thing.ProjectionFormlessPistol],
    ],
  },
  {
    thing: Thing.Gauntlets,
    members: [
      [Thing.Lingyang], [Thing.Youhu], [Thing.Yuanwu], [Thing.XiangliYao], [Thing.Iuno], [Thing.Jianxin],
      [Thing.Sigrika], [Thing.Zani], [Thing.LuukHerssen], [Thing.Roccia], [Thing.Marcato], [Thing.HollowMirage],
      [Thing.Stonard], [Thing.GauntletsNo21D], [Thing.AmityAccord], [Thing.CelestialSpiral],
      [Thing.LegendOfDrunkenHero], [Thing.AetherStrike], [Thing.VeritysHandle], [Thing.MoongazersSigil],
      [Thing.BlazingJustice], [Thing.Tragicomedy], [Thing.SolswornCiphers], [Thing.DaybreakersSpine],
      [Thing.AbyssSurges], [Thing.PulsationBracer], [Thing.GauntletsOfNight], [Thing.GauntletsOfVoyager],
      [Thing.GuardianGauntlets], [Thing.TyroGauntlets], [Thing.TrainingGauntlets], [Thing.OriginiteTypeIV],
      [Thing.ProjectionFormlessGauntlets],
    ],
  },
  {
    thing: Thing.Rectifier,
    members: [
      [Thing.Zhezhi], [Thing.Baizhi], [Thing.Suisui], [Thing.Lucilla], [Thing.Encore], [Thing.Anna], [Thing.Denia],
      [Thing.Yinlin], [Thing.Hsin], [Thing.Buling], [Thing.Shorekeeper], [Thing.Verina], [Thing.Phoebe],
      [Thing.Phrolova], [Thing.Cantarella], [Thing.Variation], [Thing.Augment], [Thing.CometFlare],
      [Thing.RectifierNo25], [Thing.JinzhouKeeper], [Thing.FusionAccretion], [Thing.WaltzInMasquerade],
      [Thing.CallOfTheAbyss], [Thing.RadiantDawn], [Thing.OceansGift], [Thing.Stringmaster], [Thing.StellarSymphony],
      [Thing.RimeDrapedSprouts], [Thing.LetheanElegy], [Thing.LuminousHymn], [Thing.WhispersOfSirens],
      [Thing.ForgedDwarfStar], [Thing.FreezeFrame], [Thing.FirstlightsHerald], [Thing.BloomingJadehaven],
      [Thing.NightmaresDesire], [Thing.CosmicRipples], [Thing.BosonAstrolabe, Rarity.Wuwillion],
      [Thing.RectifierOfNight],
      [Thing.RectifierOfVoyager], [Thing.GuardianRectifier], [Thing.TyroRectifier], [Thing.TrainingRectifier],
      [Thing.OriginiteTypeV], [Thing.ProjectionOceansGift], [Thing.ProjectionFormlessRectifier],
    ],
  },
];
