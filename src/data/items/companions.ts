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
  companion(Thing.Lario, Rarity.Elusive),
  companion(Thing.Youtan, Rarity.Common),
  companion(Thing.Cloudy, Rarity.Common),
  companion(Thing.Cosmos, Rarity.Common),
  companion(Thing.Zapstring, Rarity.Common),
  companion(Thing.Pero, Rarity.Uncommon),
  companion(Thing.EnsembleSylph, Rarity.Rare, ["Ensemble Sylphs", "Sylph"]),
  companion(Thing.Dreamweaver, Rarity.Elusive, ["Dreamweavers"]),
  companion(Thing.IvoryHerald, Rarity.Elusive),
  companion(Thing.InklitSpirit, Rarity.Elusive, ["Inklit Spirits"]),
  companion(Thing.ChimeiWangliang, Rarity.Elusive),
  companion(Thing.XuanfangMechanism, Rarity.Elusive,
    ["Xuanfang Mechanisms", "Colossal Xuanfang Mechanism"]),
  companion(Thing.Dreambind, Rarity.Elusive),
  companion(Thing.HoverCannon, Rarity.Elusive, ["Hover Cannons"]),
  companion(Thing.Phantom, Rarity.Elusive, ["Phantoms"]),
  companion(Thing.DimStarButterfly, Rarity.Elusive, ["Dim Star Butterflies"]),
  // a 4★ few play, but her Liberation throws a giant one and it has its own plushie
  companion(Thing.Squeakie, Rarity.Wuwillion),
  // an echo too (overlords.ts)
  { thing: Thing.HecateCompanion, name: "Hecate", base: Rarity.Common },
];
