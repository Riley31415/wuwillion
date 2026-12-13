import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { Resonator } from "./resonators.js";

/** the debuffs a hit can leave on a target */
export enum Debuff {
  SpectroFrazzle = "Spectro Frazzle",
  AeroErosion = "Aero Erosion",
  HavocBane = "Havoc Bane",
  FusionBurst = "Fusion Burst",
  ElectroFlare = "Electro Flare",
  GlacioChafe = "Glacio Chafe",
  HeliacalEmber = "Heliacal Ember",
  Stagnation = "Stagnation",
  Frozen = "Frozen",
  ElectroRage = "Electro Rage",
  Shimmer = "Shimmer",
  SinnersMark = "Sinner's Mark",
  GlacioBite = "Glacio Bite",
  TuneRuptureShifting = "Tune Rupture - Shifting",
  TuneStrainShifting = "Tune Strain - Shifting",
  TuneRuptureInterfered = "Tune Rupture - Interfered",
  TuneStrainInterfered = "Tune Strain - Interfered",
  HackShifting = "Hack - Shifting",
  HackInterfered = "Hack - Interfered",
  Slow = "Slow",
  PunishmentMark = "Punishment Mark",
  UnseenSnare = "Unseen Snare",
  Frostbind = "Frostbind",
  Mindlock = "Mindlock",
  Deconstruction = "Deconstruction",
  BreachProtocol = "Breach Protocol",
  ObservationMarker = "Observation Marker",
  InterferedMarker = "Interfered Marker",
  HazyDream = "Hazy Dream",
  Dispersion = "Dispersion",
  IncineratingWill = "Incinerating Will",
  FusionTrail = "Fusion Trail",
  RupturousTrail = "Rupturous Trail",
  PhotosynthesisMark = "Photosynthesis Mark",
  CyberwareMalfunction = "Cyberware Malfunction",
}

export const DEBUFFS: Answer[] = [
  { name: Debuff.SpectroFrazzle, base: Rarity.Common, tags: [] },
  { name: Debuff.AeroErosion, base: Rarity.Common, tags: [] },
  { name: Debuff.HavocBane, base: Rarity.Common, tags: [] },
  { name: Debuff.FusionBurst, base: Rarity.Common, tags: [] },
  { name: Debuff.ElectroFlare, base: Rarity.Common, tags: [] },
  { name: Debuff.GlacioChafe, base: Rarity.Common, tags: [] },

  // general debuffs and the named marks kits inflict (phrololab's kits, names as the 3.8 text has them)
  { name: Debuff.HeliacalEmber, base: Rarity.Rare, tags: [[Resonator.Zani, Rarity.Uncommon]] },
  // its kit text says Stagnate: Brant and Xuanling only at Resonance Chain 1, Hsin with 50 Heart of Thunder
  {
    name: Debuff.Stagnation,
    base: Rarity.Uncommon,
    tags: [
      [Resonator.Phrolova], [Resonator.Sigrika], [Resonator.Lucy], [Resonator.Hiyuki], [Resonator.Mornye],
      [Resonator.Rebecca], [Resonator.RoverElectro], [Resonator.Suoming], [Resonator.Cartethyia], [Resonator.Qiuyuan],
      [Resonator.Phoebe], [Resonator.Zani], [Resonator.Chisa], [Resonator.Hsin], [Resonator.Brant],
      [Resonator.YangyangXuanling],
    ],
    aliases: ["Stagnate"],
  },

  // the Glacio Chafe appliers
  {
    name: Debuff.Frozen,
    base: Rarity.Uncommon,
    note: "Glacio Chafe at full stacks",
    tags: [[Resonator.Lucilla], [Resonator.Suisui], [Resonator.Hiyuki]],
    aliases: ["Freeze"],
  },
  { name: Debuff.ElectroRage, base: Rarity.Rare, note: "Electro Flare past its cap", tags: [] },
  { name: Debuff.Shimmer, base: Rarity.Rare, tags: [[Resonator.RoverSpectro]] },
  { name: Debuff.SinnersMark, base: Rarity.Rare, tags: [[Resonator.Yinlin]] },
  { name: Debuff.GlacioBite, base: Rarity.Rare, tags: [[Resonator.Hiyuki]] },
  { name: Debuff.TuneRuptureShifting, base: Rarity.Rare, tags: [] },
  { name: Debuff.TuneStrainShifting, base: Rarity.Rare, tags: [] },

  { name: Debuff.TuneRuptureInterfered, base: Rarity.Legendary, tags: [] },
  { name: Debuff.TuneStrainInterfered, base: Rarity.Legendary, tags: [] },
  { name: Debuff.HackShifting, base: Rarity.Legendary, tags: [] },
  { name: Debuff.HackInterfered, base: Rarity.Legendary, tags: [] },
  {
    name: Debuff.Slow,
    base: Rarity.Legendary,
    note: "Glacio Chafe, Electro Flare",
    tags: [],
    aliases: ["Movement Speed Reduction"],
  },
  { name: Debuff.PunishmentMark, base: Rarity.Legendary, tags: [[Resonator.Yinlin]] },
  { name: Debuff.UnseenSnare, base: Rarity.Legendary, tags: [[Resonator.Chisa]] },
  { name: Debuff.Frostbind, base: Rarity.Legendary, tags: [[Resonator.Hiyuki]] },
  { name: Debuff.Mindlock, base: Rarity.Legendary, tags: [[Resonator.Qingxiao]] },
  { name: Debuff.Deconstruction, base: Rarity.Legendary, tags: [[Resonator.Carlotta]] },
  { name: Debuff.BreachProtocol, base: Rarity.Legendary, tags: [[Resonator.Lucy]] },

  { name: Debuff.ObservationMarker, base: Rarity.Legendary, tags: [[Resonator.Mornye]] },
  { name: Debuff.InterferedMarker, base: Rarity.Legendary, tags: [[Resonator.Mornye]] },
  { name: Debuff.HazyDream, base: Rarity.Legendary, tags: [[Resonator.Cantarella]] },
  { name: Debuff.Dispersion, base: Rarity.Legendary, tags: [[Resonator.Carlotta]] },
  { name: Debuff.IncineratingWill, base: Rarity.Legendary, tags: [[Resonator.Danjin]] },
  { name: Debuff.FusionTrail, base: Rarity.Legendary, tags: [[Resonator.Aemeath]] },
  { name: Debuff.RupturousTrail, base: Rarity.Legendary, tags: [[Resonator.Aemeath]] },
  { name: Debuff.PhotosynthesisMark, base: Rarity.Legendary, tags: [[Resonator.Verina]] },
  // the One in a Wuwillion: the Cyberpunk collab's, which few remember
  { name: Debuff.CyberwareMalfunction, base: Rarity.Wuwillion, tags: [[Resonator.Lucy]] },
];
