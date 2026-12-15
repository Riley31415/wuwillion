import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// a debuff is owned by the Resonators inflicting it (resonators.ts)
export const DEBUFFS: Entry[] = [
  { thing: Thing.SpectroFrazzleDebuff, name: "Spectro Frazzle", base: Rarity.Common },
  { thing: Thing.AeroErosionDebuff, name: "Aero Erosion", base: Rarity.Common },
  { thing: Thing.HavocBaneDebuff, name: "Havoc Bane", base: Rarity.Common },
  { thing: Thing.FusionBurstDebuff, name: "Fusion Burst", base: Rarity.Common },
  { thing: Thing.ElectroFlareDebuff, name: "Electro Flare", base: Rarity.Common },
  { thing: Thing.GlacioChafeDebuff, name: "Glacio Chafe", base: Rarity.Common },

  // general debuffs and the named marks kits inflict (names as the 3.8 text has them)
  { thing: Thing.HeliacalEmber, base: Rarity.Rare },
  { thing: Thing.Stagnation, base: Rarity.Uncommon, aliases: ["Stagnate"] },
  { thing: Thing.Frozen, base: Rarity.Uncommon, note: "Glacio Chafe at full stacks", aliases: ["Freeze"] },
  { thing: Thing.ElectroRage, base: Rarity.Rare, note: "Electro Flare past its cap" },
  { thing: Thing.Shimmer, base: Rarity.Rare },
  { thing: Thing.SinnersMark, base: Rarity.Rare },
  { thing: Thing.GlacioBite, base: Rarity.Rare },
  { thing: Thing.TuneRuptureShifting, base: Rarity.Rare },
  { thing: Thing.TuneStrainShifting, base: Rarity.Rare },

  { thing: Thing.TuneRuptureInterfered, base: Rarity.Elusive },
  { thing: Thing.TuneStrainInterfered, base: Rarity.Elusive },
  { thing: Thing.TuneConcordShifting, base: Rarity.Elusive },
  { thing: Thing.TuneConcordInterfered, base: Rarity.Elusive },
  { thing: Thing.HackShifting, base: Rarity.Elusive },
  { thing: Thing.HackInterfered, base: Rarity.Elusive },
  { thing: Thing.PunishmentMark, base: Rarity.Elusive },
  { thing: Thing.UnseenSnare, base: Rarity.Elusive },
  { thing: Thing.Frostbind, base: Rarity.Elusive },
  { thing: Thing.Mindlock, base: Rarity.Elusive },
  { thing: Thing.Deconstruction, base: Rarity.Elusive },
  { thing: Thing.BreachProtocol, base: Rarity.Elusive },

  { thing: Thing.ObservationMarker, base: Rarity.Elusive },
  { thing: Thing.InterferedMarker, base: Rarity.Elusive },
  { thing: Thing.HazyDream, base: Rarity.Elusive },
  { thing: Thing.Dispersion, base: Rarity.Elusive },
  { thing: Thing.IncineratingWill, base: Rarity.Elusive },
  { thing: Thing.FusionTrail, base: Rarity.Elusive },
  { thing: Thing.RupturousTrail, base: Rarity.Elusive },
  { thing: Thing.PhotosynthesisMark, base: Rarity.Elusive },
  // the One in a Wuwillion: the Cyberpunk collab's, which few remember
  { thing: Thing.CyberwareMalfunction, base: Rarity.Wuwillion },
];
