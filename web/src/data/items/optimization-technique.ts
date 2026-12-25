import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";

// the swap every rotation guide teaches first; the roll cancel only the deepest dig out. The styles, how
// a whole rotation is shared out, are team archetypes too (resonator-archetype.ts), rated alike
export const OptimizationTechnique = things(Group.OptimizationTechnique, {
  QuickSwap: ["Quick Swap", [], "Quickswap", "Quickswapping", "QS"],
  SwapCancel: ["Swap Cancel"],
  DashCancel: ["Dash Cancel", [], "Dodge Cancel", "DC"],
  RotationInOrder: ["123", [], "1-2-3", "1 2 3", "One Two Three", "123 Rotation", "Kuro", "Kuro Approved",
    { note: "standard 123 kuro approved rotation" }],
  HypercarryRotation: ["Hypercarry", [], "Hyper Carry"],
  ...rarity(Rarity.Uncommon, {
    Macro: ["Macro", [], "Macros", "Macroing"],
    SkillCancel: ["Skill Cancel", [], "Resonance Skill Cancel", "Res Skill Cancel", "E Cancel"],
    AnimationCancel: ["Animation Cancel", [], "Anim Cancel"],
  }),
  ...rarity(Rarity.Rare, {
    DualDPSRotation: ["Dual DPS", [], "Dual Carry", "Double DPS", "Two DPS"],
    UnisonRotation: ["Unison", [], "Unison Response", { note: "Hsin, Suoming, Jinhsi..." }],
    JumpCancel: ["Jump Cancel", [], "JC"],
    SwapBack: ["Swap Back", [], { note: "swap and return to chain into the next attack" }],
    DoubleIntro: ["Double Intro", [], { note: "for main DPS Brant, Camellya, rarely Luuk, Suoming, etc..." }],
    LiberationCancel: ["Liberation Cancel", [], "Resonance Liberation Cancel", "Lib Cancel", "Ult Cancel",
      "Ultimate Cancel", "R Cancel"],
    HeavyCancel: ["Heavy Cancel", [], "Heavy Attack Cancel", "HA Cancel"],
    InstaCancel: ["Insta Cancel", [], "Instant Cancel"],
    EchoCancel: ["Echo Cancel", [], "Echo Swap Cancel", "Cancel", "Q Cancel", "Echo Skill Cancel"],
  }),
  ...rarity(Rarity.Elusive, {
    TripleDPSRotation: ["Triple DPS", [], "Triple Carry", "Three DPS"],
    IntroScam: ["Intro Scam", [], { note: "brings lingering damage into the next WhiWa wave" }],
    JumpCancelCancel: ["Jump Cancel Cancel", [], "JCC",
      { note: "cancels Hiyuki's Iai into her Bitterfrost Heavy Attack, among other things" }],
    GlideCancel: ["Glide Cancel", [], "Jinhsi Glide Cancel", "Jinhsi Jump Cancel", "Jinhsi Cancel", "JJC",
      { note: "Jinhsi's" }],
    TabWheelScam: ["Tab Wheel Scam", [], "Utility Scam", "Tab Scam",
      { note: "RIP WhiWa scam, removed in 2.8 update" }],
    PhotoPause: ["Photo Pause", [], "Photo Cancel", "Camera Pause", "Camera Cancel",
      { note: "loaded the boss faster in ToA speedruns, removed in 2.8 update" }],
  }),
  ...rarity(Rarity.Wuwillion, {
    RollCancel: ["Roll Cancel", [], { note: "used to allow Jinhsi puke instantly after a plunge" }],
  }),
});
