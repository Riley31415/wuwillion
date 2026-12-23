import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { Resonator } from "./resonator.js";

// a debuff is owned by the Resonators inflicting it (resonators.ts), an Interfered one by those responding to it
export const Debuff = things(Group.Debuff, {
  SpectroFrazzleDebuff: ["Spectro Frazzle", [Resonator.RoverSpectro, Resonator.Phoebe], "Frazzle"],
  AeroErosionDebuff: ["Aero Erosion", [Resonator.RoverAero, Resonator.Cartethyia, Resonator.Ciaccona], "Erosion"],
  HavocBaneDebuff: ["Havoc Bane", [Resonator.Chisa, Resonator.YangyangXuanling], "Bane"],
  FusionBurstDebuff: ["Fusion Burst", [Resonator.Aemeath, Resonator.Denia], "Burst"],
  ElectroFlareDebuff: ["Electro Flare", [Resonator.RoverElectro, Resonator.Hsin, Resonator.Buling], "Flare"],
  GlacioChafeDebuff: ["Glacio Chafe", [Resonator.Hiyuki, Resonator.Suisui, Resonator.Lucilla], "Chafe"],
  ...rarity(Rarity.Uncommon, {
    Stagnation: ["Stagnation", [Resonator.Hiyuki, [Resonator.Brant, undefined, "at Resonance Chain 1"],
      Resonator.Mornye, Resonator.RoverElectro, Resonator.Rebecca, [Resonator.Hsin, undefined,
      "with 50 Heart of Thunder"], Resonator.Suoming, Resonator.Cartethyia, Resonator.Sigrika, Resonator.Qiuyuan,
      Resonator.Phoebe, Resonator.Zani, Resonator.Lucy, Resonator.Phrolova, Resonator.Chisa, Resonator.Anna,
      [Resonator.YangyangXuanling, undefined, "at Resonance Chain 1"]], "Stagnate"],
    Frozen: ["Frozen", [Resonator.Hiyuki, Resonator.Suisui, Resonator.Lucilla], "Freeze",
      { note: "Glacio Chafe at full stacks" }],
  }),
  ...rarity(Rarity.Rare, {
    // general debuffs and the named marks kits inflict (names as the 3.8 text has them)
    HeliacalEmber: ["Heliacal Ember", [Resonator.Zani]],
    ElectroRage: ["Electro Rage", [Resonator.RoverElectro, Resonator.Hsin, Resonator.Buling],
      { note: "Electro Flare past its cap" }],
    Shimmer: ["Shimmer", [Resonator.RoverSpectro]],
    SinnersMark: ["Sinner's Mark", [Resonator.Yinlin]],
    GlacioBite: ["Glacio Bite", [Resonator.Hiyuki]],
    TuneRuptureShifting: ["Tune Rupture - Shifting", [Resonator.Aemeath, Resonator.Lynae, Resonator.Anna]],
    TuneStrainShifting: ["Tune Strain - Shifting", [Resonator.Denia, Resonator.Qingxiao, Resonator.Lynae,
      Resonator.LuukHerssen]],
  }),
  ...rarity(Rarity.Elusive, {
    TuneRuptureInterfered: ["Tune Rupture - Interfered", [Resonator.Aemeath, Resonator.Mornye, Resonator.Lynae,
      Resonator.Anna, Resonator.Lucielle]],
    TuneStrainInterfered: ["Tune Strain - Interfered", [Resonator.Denia, Resonator.Qingxiao, Resonator.LuukHerssen]],
    TuneConcordShifting: ["Tune Concord - Shifting", [Resonator.Anna]],
    TuneConcordInterfered: ["Tune Concord - Interfered", [Resonator.Anna, Resonator.Lucielle]],
    HackShifting: ["Hack - Shifting", [Resonator.Rebecca, Resonator.Lucy]],
    HackInterfered: ["Hack - Interfered", [Resonator.Rebecca, Resonator.Lucy]],
    PunishmentMark: ["Punishment Mark", [Resonator.Yinlin]],
    UnseenSnare: ["Unseen Snare", [Resonator.Chisa]],
    Frostbind: ["Frostbind", [Resonator.Hiyuki]],
    Mindlock: ["Mindlock", [Resonator.Qingxiao]],
    Deconstruction: ["Deconstruction", [Resonator.Carlotta]],
    // Lucy's Spoofing Programs, less the one that only deals DMG (Synapse Burnout)
    BreachProtocol: ["Breach Protocol", [Resonator.Lucy]],
    CrippleMovement: ["Cripple Movement", [Resonator.Lucy]],
    WeaponGlitch: ["Weapon Glitch", [Resonator.Lucy]],
    Cyberpsychosis: ["Cyberpsychosis", [Resonator.Lucy]],
    Mistune: ["Mistune", [], "Mistuned", { note: "an enemy at full Off-Tune" }],
    ObservationMarker: ["Observation Marker", [Resonator.Mornye]],
    InterferedMarker: ["Interfered Marker", [Resonator.Mornye]],
    HazyDream: ["Hazy Dream", [Resonator.Cantarella]],
    Dispersion: ["Dispersion", [Resonator.Carlotta]],
    IncineratingWill: ["Incinerating Will", [Resonator.Danjin]],
    FusionTrail: ["Fusion Trail", [Resonator.Aemeath]],
    RupturousTrail: ["Rupturous Trail", [Resonator.Aemeath]],
    PhotosynthesisMark: ["Photosynthesis Mark", [Resonator.Verina]],
  }),
  ...rarity(Rarity.Wuwillion, {
    // the One in a Wuwillion: the Cyberpunk collab's, which few remember
    CyberwareMalfunction: ["Cyberware Malfunction", [Resonator.Lucy]],
  }),
});
