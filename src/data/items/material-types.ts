import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { INGREDIENTS } from "./ingredients.js";

// where a material comes from, each the parent of its materials: a flower (any plant), an ore (a mineral or fossil)
// or a critter is picked up or caught in the open world, as an animal part is
export const MATERIAL_TYPES: Entry[] = [
  {
    thing: Thing.EnemyDrop,
    members: [
      [Thing.LFWhisperinCore], [Thing.MFWhisperinCore], [Thing.HFWhisperinCore], [Thing.FFWhisperinCore],
      [Thing.LFHowlerCore], [Thing.MFHowlerCore], [Thing.HFHowlerCore], [Thing.FFHowlerCore],
      [Thing.LFPolygonCore], [Thing.MFPolygonCore], [Thing.HFPolygonCore], [Thing.FFPolygonCore],
      [Thing.LFMechCore], [Thing.MFMechCore], [Thing.HFMechCore], [Thing.FFMechCore], [Thing.LFTidalResiduum],
      [Thing.MFTidalResiduum], [Thing.HFTidalResiduum], [Thing.FFTidalResiduum], [Thing.CrudeRing],
      [Thing.BasicRing], [Thing.ImprovedRing], [Thing.TailoredRing], [Thing.MaskOfConstraint],
      [Thing.MaskOfErosion], [Thing.MaskOfDistortion], [Thing.MaskOfInsanity], [Thing.LFCarvedCrystal],
      [Thing.MFCarvedCrystal], [Thing.HFCarvedCrystal], [Thing.FFCarvedCrystal], [Thing.LFExoswarmCore],
      [Thing.MFExoswarmCore], [Thing.HFExoswarmCore], [Thing.FFExoswarmCore], [Thing.LFAutopuppetKernel],
      [Thing.MFAutopuppetKernel], [Thing.HFAutopuppetKernel], [Thing.FFAutopuppetKernel], [Thing.LFWavewornShard],
      [Thing.MFWavewornShard], [Thing.HFWavewornShard], [Thing.FFWavewornShard], [Thing.IncompleteCombustor],
      [Thing.RemnantCombustor], [Thing.ReverbCombustor], [Thing.AftertuneCombustor], [Thing.WornExoswarmPendant],
      [Thing.ChippedExoswarmPendant], [Thing.FracturedExoswarmPendant], [Thing.IntactExoswarmPendant],
      [Thing.BrokenString], [Thing.SplicedString], [Thing.MelodicString], [Thing.SolidifiedString],
      [Thing.LFWarbornCore], [Thing.MFWarbornCore], [Thing.HFWarbornCore], [Thing.FFWarbornCore],
      [Thing.LFStormCore], [Thing.MFStormCore], [Thing.HFStormCore], [Thing.FFStormCore],
    ],
  },
  {
    thing: Thing.BossDrop,
    members: [
      [Thing.RageTacetCore], [Thing.ThunderingTacetCore], [Thing.RoaringRockFist], [Thing.HiddenThunderTacetCore],
      [Thing.StrifeTacetCore], [Thing.SoundKeepingTacetCore], [Thing.GroupAbominationTacetCore],
      [Thing.ElegyTacetCore], [Thing.GoldDissolvingFeather], [Thing.MysteriousCode],
      [Thing.TopologicalConfinement], [Thing.CleansingConch], [Thing.BlightedCrownOfPuppetKing],
      [Thing.PlatinumCore], [Thing.AbyssalHusk], [Thing.UnfadingGlory], [Thing.TruthInLies], [Thing.BlazingBone],
      [Thing.BurningJudgment], [Thing.ForgedEmpyreansSigh], [Thing.NightmareFlashdrive], [Thing.OurChoice],
      [Thing.SolidaritysLoneflame], [Thing.SuncovetersReach], [Thing.CagebreakersSlough], [Thing.SilentIronHeart],
      [Thing.ToTomorrow],
    ],
  },
  {
    thing: Thing.WeeklyBossDrop,
    members: [
      [Thing.MonumentBell], [Thing.DreamlessFeather], [Thing.SentinelsDagger], [Thing.UnendingDestruction],
      [Thing.GoldInMemory], [Thing.CurseOfTheAbyss], [Thing.RemnantOfTheWheel], [Thing.SkywardGlazedHeart],
      [Thing.TheNetherworldsStare], [Thing.WeWhoQuestion], [Thing.WhenIrisesBloom],
    ],
  },
  {
    thing: Thing.Flower,
    members: [
      [Thing.Iris], [Thing.Coriolus], [Thing.PecokFlower], [Thing.BellePoppy], [Thing.Lanternberry],
      [Thing.TerraspawnFungus], [Thing.VioletCoral], [Thing.WintryBell], [Thing.LoongsPearl], [Thing.PavoPlum],
      [Thing.SeasideCendrelis], [Thing.BambooIris], [Thing.SwordAcorus], [Thing.FirecrackerJewelweed],
      [Thing.StoneRose], [Thing.BloodleafViburnum], [Thing.LuminousCalendula], [Thing.BladeBlossom],
      [Thing.BloomOfHearkening], [Thing.CloudperchSeed], [Thing.Edelschnee], [Thing.ForgetMeNot], [Thing.MiasmicBranch],
      [Thing.Redbell], [Thing.ReverieLily], [Thing.Rimewisp], [Thing.SliverglowBloom], [Thing.SummerFlower],
      [Thing.DreamOfStars], [Thing.GeminiSpore], [Thing.LotusSeeds], [Thing.Dewvetch], [Thing.Erodorchid],
      [Thing.Waterlamp], [Thing.Bunnywort], [Thing.Viola], [Thing.Cliffrecluse], [Thing.Gemberry], [Thing.GloomSlough],
      [Thing.SilverLotus], [Thing.CradleLichen],
    ],
  },
  {
    thing: Thing.Ore,
    members: [
      [Thing.GoldenFleece], [Thing.Nova], [Thing.Lampylumen], [Thing.Indigoite], [Thing.Floramber],
      [Thing.Scarletthorn], [Thing.JadeWood], [Thing.MossAmber], [Thing.ArithmeticShell], [Thing.ResonantCalcite],
      [Thing.FoolsGold], [Thing.Fluorite], [Thing.Luxite], [Thing.MeteoricIron], [Thing.FloralCrestJade],
    ],
  },
  {
    thing: Thing.Critter,
    members: [
      [Thing.Blobfly], [Thing.Frostbug], [Thing.Soliskin], [Thing.Musicfly], [Thing.AzureLizard],
      [Thing.BlackStripedFrog], [Thing.BlueFeatherButterfly], [Thing.Chrysopa], [Thing.GoldenRingedDragonfly],
      [Thing.GoldenbackFrog], [Thing.GreenPitLizard], [Thing.PhoenixButterfly], [Thing.RedFeatherButterfly],
      [Thing.SilverBandedLizard], [Thing.FlowborneDream], [Thing.Leafweaver], [Thing.GoldcrestScarab],
      [Thing.Dripsnail],
    ],
  },
  {
    thing: Thing.Animal,
    members: [
      [Thing.Afterlife], [Thing.PastReveries], [Thing.BloodAndMarrow], [Thing.LuckyGold], [Thing.Chromeshell],
      [Thing.Feather], [Thing.ThiefsTalon], [Thing.Fur], [Thing.Titanhorn], [Thing.WaxweaverWeb],
    ],
  },
  {
    thing: Thing.ForgeryDrop,
    members: [
      [Thing.WavewornResidue210], [Thing.WavewornResidue226], [Thing.WavewornResidue235],
      [Thing.WavewornResidue239], [Thing.InertMetallicDrip], [Thing.ReactiveMetallicDrip],
      [Thing.PolarizedMetallicDrip], [Thing.HeterizedMetallicDrip], [Thing.ImpurePhlogiston],
      [Thing.ExtractedPhlogiston], [Thing.RefinedPhlogiston], [Thing.FlawlessPhlogiston], [Thing.LentoHelix],
      [Thing.AdagioHelix], [Thing.AndanteHelix], [Thing.PrestoHelix], [Thing.CadenceSeed], [Thing.CadenceBud],
      [Thing.CadenceLeaf], [Thing.CadenceBlossom], [Thing.MonowingPolarizer], [Thing.LayeredWingPolarizer],
      [Thing.BrokenWingPolarizer], [Thing.PolywingPolarizer], [Thing.FracturedShell], [Thing.AftertuneShell],
      [Thing.RemnantShell], [Thing.ReverbShell], [Thing.RainEtchedStone], [Thing.DrizzleEtchedStone],
      [Thing.ShowerEtchedStone], [Thing.StormEtchedStone],
    ],
  },
  {
    thing: Thing.EchoDevelopment,
    members: [
      [Thing.PremiumSealedTube], [Thing.PremiumTuner], [Thing.AdvancedSealedTube], [Thing.MediumSealedTube],
      [Thing.BasicSealedTube], [Thing.AdvancedTuner], [Thing.MediumTuner], [Thing.Modifier], [Thing.Transducer],
    ],
  },
  // Cooking's processed ingredients
  { thing: Thing.Ingredient, members: INGREDIENTS.map((e): [Thing] => [e.thing]) },
  // each Resonator's own, sold for Afterglow Coral
  {
    thing: Thing.Waveband,
    aliases: [
      "Sequence Node", "Sequence", "Resonance Chain", "Chains", "At Dream's Edge - Waveband",
      "Verina's Waveband", "Encore's Waveband", "Calcharo's Waveband", "Lingyang's Waveband", "Jianxin's Waveband",
      "Yangyang's Waveband", "Baizhi's Waveband", "Jiyan's Waveband", "Yinlin's Waveband", "Chixia's Waveband",
      "Aalto's Waveband", "Jinhsi's Waveband", "Changli's Waveband", "Taoqi's Waveband", "Mortefi's Waveband",
      "Xiangli Yao's Waveband", "Zhezhi's Waveband", "Danjin's Waveband", "Yuanwu's Waveband",
      "The Shorekeeper's Waveband", "Sanhua's Waveband", "Camellya's Waveband", "Carlotta's Waveband",
      "Roccia's Waveband", "Phoebe's Waveband", "Brant's Waveband", "Cantarella's Waveband", "Zani's Waveband",
      "Ciaccona's Waveband", "Cartethyia's Waveband", "Lupa's Waveband", "Lumi's Waveband", "Phrolova's Waveband",
      "Lucy's Waveband", "Rebecca's Waveband",
    ],
  },
];
