import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// the swap and the jump every rotation guide teaches first; the roll cancel only the deepest dig out
export const OPTIMIZATION_TECHNIQUES: Entry[] = [
  { thing: Thing.QuickSwap, base: Rarity.Uncommon, aliases: ["Quickswap"] },
  { thing: Thing.SwapCancel, base: Rarity.Uncommon },
  { thing: Thing.SwapBack, base: Rarity.Rare },
  { thing: Thing.JumpCancel, base: Rarity.Common, aliases: ["JC"] },
  { thing: Thing.DashCancel, base: Rarity.Uncommon, aliases: ["Dodge Cancel", "DC"] },
  { thing: Thing.SkillCancel, base: Rarity.Uncommon },
  { thing: Thing.DoubleIntro, base: Rarity.Rare },
  { thing: Thing.LiberationCancel, base: Rarity.Rare },
  { thing: Thing.HeavyCancel, base: Rarity.Rare },
  { thing: Thing.InstaCancel, base: Rarity.Legendary, aliases: ["Instant Cancel"] },
  { thing: Thing.RollCancel, base: Rarity.Wuwillion },
  { thing: Thing.JumpCancelCancel, base: Rarity.Legendary, aliases: ["JCC"] },
  { thing: Thing.JinhsiGlideCancel, base: Rarity.Legendary, aliases: ["JJC"] },
  { thing: Thing.IntroScam, base: Rarity.Rare },
  { thing: Thing.TabWheelScam, base: Rarity.Wuwillion },
  { thing: Thing.PhotoPause, base: Rarity.Legendary },
];
