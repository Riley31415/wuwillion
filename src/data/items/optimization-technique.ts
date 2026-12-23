import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";

// the swap and the jump every rotation guide teaches first; the roll cancel only the deepest dig out
export const OptimizationTechnique = things(Group.OptimizationTechnique, {
  QuickSwap: ["Quick Swap", [], "Quickswap", "Quickswapping"],
  SwapCancel: ["Swap Cancel"],
  JumpCancel: ["Jump Cancel", [], "JC"],
  DashCancel: ["Dash Cancel", [], "Dodge Cancel", "DC"],
  ...rarity(Rarity.Uncommon, {
    SkillCancel: ["Skill Cancel", [], "Resonance Skill Cancel", "Res Skill Cancel"],
    AnimationCancel: ["Animation Cancel", [], "Anim Cancel"],
  }),
  ...rarity(Rarity.Rare, {
    SwapBack: ["Swap Back"],
    DoubleIntro: ["Double Intro"],
    LiberationCancel: ["Liberation Cancel", [], "Resonance Liberation Cancel", "Lib Cancel", "Ult Cancel",
      "Ultimate Cancel"],
    HeavyCancel: ["Heavy Cancel", [], "Heavy Attack Cancel", "HA Cancel"],
    IntroScam: ["Intro Scam"],
    EchoCancel: ["Echo Cancel", [], "Echo Swap Cancel", "Inferno Rider Cancel",
      { note: "Inferno Rider's swap cancel" }],
  }),
  ...rarity(Rarity.Elusive, {
    InstaCancel: ["Insta Cancel", [], "Instant Cancel"],
    JumpCancelCancel: ["Jump Cancel Cancel", [], "JCC"],
    GlideCancel: ["Glide Cancel", [], "Jinhsi Glide Cancel", "Jinhsi Jump Cancel", "Jinhsi Cancel", "JJC"],
    TabWheelScam: ["Tab Wheel Scam"],
    PhotoPause: ["Photo Pause"],
  }),
  ...rarity(Rarity.Wuwillion, {
    RollCancel: ["Roll Cancel"],
  }),
});
