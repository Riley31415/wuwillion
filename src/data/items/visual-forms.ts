import type { Entry } from "../model.js";
import { Group } from "../group.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// a visual form: a Resonator's body or look visibly changed, even a little (a weapon or summon alone is not); a being
// of its own is a companion (companions.ts)
export const VISUAL_FORMS: Entry[] = [
  {
    thing: Thing.FleurdelysVisualForm, name: "Fleurdelys", base: Rarity.Uncommon, note: "her other self",
  },
  {
    thing: Thing.AemeathMech, base: Rarity.Uncommon, note: "a mech",
    aliases: ["Aemeath Mech", "Mech"],
  },
  { thing: Thing.MoonFox, base: Rarity.Uncommon, note: "a fox" },
  { thing: Thing.StridingLion, base: Rarity.Rare, note: "a lion's head" },
  { thing: Thing.BlossomMode, base: Rarity.Rare, note: "vines and flowers" },
  { thing: Thing.Incarnation, base: Rarity.Legendary, note: "dragon horns" },
  { thing: Thing.DemonHypostasis, base: Rarity.Legendary, note: "wings" },
  {
    thing: Thing.AntlerAndMask, base: Rarity.Wuwillion, note: "antlers and a mask",
    aliases: ["Antlers", "Antler and Mask", "Antlers and Mask"],
  },
  { thing: Thing.UnboundForm, base: Rarity.Rare, note: "a butterfly" },
  { thing: Thing.DarkSurge, base: Rarity.Rare, note: "wings" },
  { thing: Thing.InfernoMode, base: Rarity.Uncommon, note: "her tie off and burning white hair" },
  { thing: Thing.ForeclaimedSelfVisualForm, name: "Foreclaimed Self", base: Rarity.Legendary, note: "a blue form" },
  { thing: Thing.BreakdownForm, base: Rarity.Rare, note: "a Threnodian form" },
  { thing: Thing.Yinghuo, base: Rarity.Legendary, note: "white hair" },
  { thing: Thing.InksplashOfMind, base: Rarity.Legendary, note: "once his Swordster's Soliloquy is full" },
  {
    thing: Thing.NewMoon, base: Rarity.Rare, note: "her Lunar Cycle's other state",
    aliases: ["Lunar Cycle - New Moon"],
  },
];
