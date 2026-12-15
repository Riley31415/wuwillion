import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// what a thing counts as past its own group (a critter as a Material), each owning those things at how well
// known that is: the rarity the link adds to the thing's own
export const ITEM_TYPES: Entry[] = [
  {
    thing: Thing.CountsAsActionType,
    members: [
      [Thing.CoordinatedAttack, Rarity.Uncommon],
    ],
  },
  {
    thing: Thing.CountsAsResonatorArchetype,
    members: [
      [Thing.CoordinatedAttack, Rarity.Uncommon], [Thing.QuickSwap],
    ],
  },
  {
    thing: Thing.CountsAsDebuff,
    members: [
      [Thing.SpectroRESReduction10Pct], [Thing.VibrationStrengthReduction],
    ],
  },
  {
    thing: Thing.CountsAsGameMode,
    members: [
      [Thing.FantasiesOfTheThousandGateways, Rarity.Rare], [Thing.PhantasmaDreamland, Rarity.Legendary],
    ],
  },
  {
    thing: Thing.CountsAsMoneyPurchase,
    members: [
      [Thing.Lunite], [Thing.UnboundBrilliance, undefined, "3.99 USD at release, then 400 Astrite"],
      [Thing.CornerOfTheStarSea, undefined, "3.99 USD at release, then 400 Astrite"],
      [Thing.SpringInBloom, undefined, "3.99 USD at release, then 400 Astrite"],
      [Thing.GlazedRoseate, undefined, "3.99 USD at release, then 400 Astrite"],
      [Thing.UponRosyClouds, undefined, "3.99 USD at release, then 400 Astrite"],
      [Thing.Cloudbloom, undefined, "3.99 USD at release, then 400 Astrite"],
      [Thing.Snowpaw, undefined, "3.99 USD at release, then 400 Astrite"],
      [Thing.CloudLark, undefined, "3.99 USD at release, then 400 Astrite"], [Thing.QUEEN], [Thing.VIOLET],
      [Thing.CrystalSkyChassisSet], [Thing.NightveilPiercerModelSet],
    ],
  },
  {
    thing: Thing.CountsAsCraftable,
    members: [
      [Thing.SwordNo18, undefined, "forged from a Standard Weapon Mold"],
      [Thing.BroadbladeNo41, undefined, "forged from a Standard Weapon Mold"],
      [Thing.RectifierNo25, undefined, "forged from a Standard Weapon Mold"],
      [Thing.PistolsNo26, undefined, "forged from a Standard Weapon Mold"],
      [Thing.GauntletsNo21D, undefined, "forged from a Standard Weapon Mold"],
      [Thing.MeditationsOnMercy, undefined, "forged from a Standard Weapon Mold"],
      [Thing.FablesOfWisdom, undefined, "forged from a Standard Weapon Mold"],
      [Thing.RomanceInFarewell, undefined, "forged from a Standard Weapon Mold"],
      [Thing.LegendOfDrunkenHero, undefined, "forged from a Standard Weapon Mold"],
      [Thing.WaltzInMasquerade, undefined, "forged from a Standard Weapon Mold"],
      [Thing.CallOfTheAbyss, undefined, "forged from a Standard Weapon Mold"],
    ],
  },
  {
    thing: Thing.CountsAsCollectable,
    members: [
      [Thing.Iris], [Thing.Coriolus], [Thing.PecokFlower], [Thing.BellePoppy], [Thing.Lanternberry],
      [Thing.TerraspawnFungus], [Thing.VioletCoral], [Thing.WintryBell], [Thing.LoongsPearl], [Thing.PavoPlum],
      [Thing.GoldenFleece], [Thing.SeasideCendrelis], [Thing.BambooIris], [Thing.SwordAcorus],
      [Thing.FirecrackerJewelweed], [Thing.StoneRose], [Thing.BloodleafViburnum], [Thing.LuminousCalendula],
      [Thing.BladeBlossom], [Thing.BloomOfHearkening], [Thing.CloudperchSeed], [Thing.Edelschnee],
      [Thing.ForgetMeNot], [Thing.MiasmicBranch], [Thing.MossAmber], [Thing.Redbell], [Thing.ReverieLily],
      [Thing.Rimewisp], [Thing.SliverglowBloom], [Thing.SummerFlower], [Thing.Lampylumen], [Thing.Indigoite],
      [Thing.Floramber], [Thing.Scarletthorn], [Thing.JadeWood], [Thing.ResonantCalcite], [Thing.FoolsGold],
      [Thing.Nova], [Thing.DreamOfStars], [Thing.ArithmeticShell], [Thing.GeminiSpore], [Thing.Fluorite],
      [Thing.LotusSeeds], [Thing.Dewvetch], [Thing.Erodorchid], [Thing.Waterlamp], [Thing.Bunnywort],
      [Thing.Chromeshell], [Thing.Viola], [Thing.Cliffrecluse], [Thing.Gemberry], [Thing.GloomSlough],
      [Thing.SilverLotus], [Thing.GoldcrestScarab], [Thing.CradleLichen], [Thing.Luxite], [Thing.MeteoricIron],
      [Thing.FloralCrestJade],
    ],
  },
  {
    thing: Thing.CountsAsMinigame,
    members: [
      [Thing.Fishing],
    ],
  },
  {
    thing: Thing.CountsAsMaterial,
    members: [
      [Thing.AzureLizard], [Thing.BlackStripedFrog], [Thing.BlueFeatherButterfly], [Thing.Chrysopa],
      [Thing.GoldenRingedDragonfly], [Thing.GoldenbackFrog], [Thing.GreenPitLizard], [Thing.PhoenixButterfly],
      [Thing.RedFeatherButterfly], [Thing.SilverBandedLizard],
    ],
  },
  {
    thing: Thing.CountsAsCompanion,
    members: [
      [Thing.Abby], [Thing.Namipon], [Thing.Soliskin],
    ],
  },
  {
    thing: Thing.Synthesizable,
    members: [
      [Thing.BasicRevivalInhaler], [Thing.PremiumRevivalInhaler], [Thing.BasicNutrientBlock], [Thing.BasicEnergyBag],
      [Thing.MediumRevivalInhaler], [Thing.AdvancedRevivalInhaler], [Thing.PremiumNutrientBlock],
      [Thing.PremiumEnergyBag], [Thing.FusionPetrol], [Thing.MediumNutrientBlock], [Thing.AdvancedNutrientBlock],
      [Thing.MediumEnergyBag], [Thing.AdvancedEnergyBag], [Thing.HavocPetrol], [Thing.SpectroPetrol],
      [Thing.AeroPetrol], [Thing.ElectroPetrol], [Thing.GlacioPetrol], [Thing.TrainerSolvent],
      [Thing.FusionResistanceSpray], [Thing.AeroResistanceSpray], [Thing.ElectroResistanceSpray],
      [Thing.GlacioResistanceSpray], [Thing.SpectroResistanceSpray], [Thing.HavocResistanceSpray],
      [Thing.SupersonicSolvent], [Thing.StringSolvent], [Thing.DrummerSolvent], [Thing.MoraleTablets],
      [Thing.FusionInterferencePotion], [Thing.AeroInterferencePotion], [Thing.ElectroInterferencePotion],
      [Thing.GlacioInterferencePotion], [Thing.SpectroInterferencePotion], [Thing.HavocInterferencePotion],
      [Thing.AbyssalSolvent], [Thing.HarmonyTablets], [Thing.PassionTablets], [Thing.VigorTablets],
      [Thing.SonarCircuit], [Thing.WaypointModule], [Thing.PremiumTuner], [Thing.Iris], [Thing.Coriolus],
      [Thing.PecokFlower], [Thing.BellePoppy], [Thing.Lanternberry], [Thing.MFWhisperinCore], [Thing.HFWhisperinCore],
      [Thing.FFWhisperinCore], [Thing.WavewornResidue226], [Thing.WavewornResidue235], [Thing.WavewornResidue239],
      [Thing.ReactiveMetallicDrip], [Thing.PolarizedMetallicDrip], [Thing.HeterizedMetallicDrip],
      [Thing.MediumEnergyCore], [Thing.BasicEnergyCore], [Thing.MediumSealedTube], [Thing.BasicSealedTube],
      [Thing.AdvancedTuner], [Thing.TerraspawnFungus], [Thing.VioletCoral], [Thing.WintryBell], [Thing.LoongsPearl],
      [Thing.PavoPlum], [Thing.MFHowlerCore], [Thing.HFHowlerCore], [Thing.FFHowlerCore], [Thing.MFPolygonCore],
      [Thing.HFPolygonCore], [Thing.FFPolygonCore], [Thing.MFMechCore], [Thing.HFMechCore], [Thing.FFMechCore],
      [Thing.MFTidalResiduum], [Thing.HFTidalResiduum], [Thing.FFTidalResiduum], [Thing.BasicRing],
      [Thing.ImprovedRing], [Thing.TailoredRing], [Thing.MaskOfErosion], [Thing.MaskOfDistortion],
      [Thing.MaskOfInsanity], [Thing.ExtractedPhlogiston], [Thing.RefinedPhlogiston], [Thing.FlawlessPhlogiston],
      [Thing.AdagioHelix], [Thing.AndanteHelix], [Thing.PrestoHelix], [Thing.CadenceBud], [Thing.CadenceLeaf],
      [Thing.CadenceBlossom], [Thing.GoldenFleece], [Thing.SeasideCendrelis], [Thing.BambooIris], [Thing.SwordAcorus],
      [Thing.FirecrackerJewelweed], [Thing.StoneRose], [Thing.BloodleafViburnum], [Thing.LuminousCalendula],
      [Thing.MFCarvedCrystal], [Thing.HFCarvedCrystal], [Thing.FFCarvedCrystal], [Thing.MFExoswarmCore],
      [Thing.HFExoswarmCore], [Thing.FFExoswarmCore], [Thing.MFAutopuppetKernel], [Thing.HFAutopuppetKernel],
      [Thing.FFAutopuppetKernel], [Thing.MFWavewornShard], [Thing.HFWavewornShard], [Thing.FFWavewornShard],
      [Thing.RemnantCombustor], [Thing.ReverbCombustor], [Thing.AftertuneCombustor], [Thing.MonowingPolarizer],
      [Thing.LayeredWingPolarizer], [Thing.PolywingPolarizer], [Thing.WornExoswarmPendant],
      [Thing.ChippedExoswarmPendant], [Thing.IntactExoswarmPendant], [Thing.BrokenString], [Thing.MelodicString],
      [Thing.SolidifiedString], [Thing.SliverglowBloom], [Thing.SummerFlower], [Thing.Afterlife], [Thing.Nova],
    ],
  },
];
