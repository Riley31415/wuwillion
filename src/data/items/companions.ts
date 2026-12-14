import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// a being the kit or the Resonator's story names that acts on its own (encore.moe): a form of the Resonator (Aemeath's
// Mech, Hsin's Moon Fox), a field, projectile or object is not one; Hecate is an echo too (overlords.ts)
const companion = (thing: Thing, base: Rarity, aliases?: string[]): Entry => ({
  thing, base, ...(aliases ? { aliases } : {}),
});

export const COMPANIONS: Entry[] = [
  // Brant's sea beast, his troupe's ship (his story); Abby, Namipon and Soliskins are companions from their own lists
  companion(Thing.Lario, Rarity.Legendary),
  companion(Thing.Youtan, Rarity.Common),
  companion(Thing.Cloudy, Rarity.Common),
  companion(Thing.Cosmos, Rarity.Common),
  companion(Thing.Zapstring, Rarity.Common),
  companion(Thing.Pero, Rarity.Uncommon),
  companion(Thing.EnsembleSylph, Rarity.Rare, ["Ensemble Sylphs", "Sylph"]),
  companion(Thing.Dreamweaver, Rarity.Legendary, ["Dreamweavers"]),
  companion(Thing.IvoryHerald, Rarity.Legendary),
  companion(Thing.InklitSpirit, Rarity.Legendary, ["Inklit Spirits"]),
  companion(Thing.ChimeiWangliang, Rarity.Legendary),
  companion(Thing.XuanfangMechanism, Rarity.Legendary,
    ["Xuanfang Mechanisms", "Colossal Xuanfang Mechanism"]),
  companion(Thing.Dreambind, Rarity.Legendary),
  companion(Thing.HoverCannon, Rarity.Legendary, ["Hover Cannons"]),
  companion(Thing.Phantom, Rarity.Legendary, ["Phantoms"]),
  companion(Thing.DimStarButterfly, Rarity.Legendary, ["Dim Star Butterflies"]),
  // a 4★ few play, but her Liberation throws a giant one and it has its own plushie
  companion(Thing.Squeakie, Rarity.Wuwillion),
  // an echo too (overlords.ts)
  { thing: Thing.HecateCompanion, name: "Hecate", base: Rarity.Common },
];
