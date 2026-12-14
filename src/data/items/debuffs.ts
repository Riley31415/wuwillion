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

  { thing: Thing.TuneRuptureInterfered, base: Rarity.Legendary },
  { thing: Thing.TuneStrainInterfered, base: Rarity.Legendary },
  { thing: Thing.TuneConcordShifting, base: Rarity.Legendary },
  { thing: Thing.TuneConcordInterfered, base: Rarity.Legendary },
  { thing: Thing.HackShifting, base: Rarity.Legendary },
  { thing: Thing.HackInterfered, base: Rarity.Legendary },
  { thing: Thing.PunishmentMark, base: Rarity.Legendary },
  { thing: Thing.UnseenSnare, base: Rarity.Legendary },
  { thing: Thing.Frostbind, base: Rarity.Legendary },
  { thing: Thing.Mindlock, base: Rarity.Legendary },
  { thing: Thing.Deconstruction, base: Rarity.Legendary },
  { thing: Thing.BreachProtocol, base: Rarity.Legendary },

  { thing: Thing.ObservationMarker, base: Rarity.Legendary },
  { thing: Thing.InterferedMarker, base: Rarity.Legendary },
  { thing: Thing.HazyDream, base: Rarity.Legendary },
  { thing: Thing.Dispersion, base: Rarity.Legendary },
  { thing: Thing.IncineratingWill, base: Rarity.Legendary },
  { thing: Thing.FusionTrail, base: Rarity.Legendary },
  { thing: Thing.RupturousTrail, base: Rarity.Legendary },
  { thing: Thing.PhotosynthesisMark, base: Rarity.Legendary },
  // the One in a Wuwillion: the Cyberpunk collab's, which few remember
  { thing: Thing.CyberwareMalfunction, base: Rarity.Wuwillion },
];
