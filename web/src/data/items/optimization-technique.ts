import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";

// the swap and the jump every rotation guide teaches first; the roll cancel only the deepest dig out
export const OptimizationTechnique = things(Group.OptimizationTechnique, {
  QuickSwap: ["Quick Swap", [], "Quickswap", "Quickswapping", "QS"],
  SwapCancel: ["Swap Cancel"],
  JumpCancel: ["Jump Cancel", [], "JC"],
  DashCancel: ["Dash Cancel", [], "Dodge Cancel", "DC"],
  ...rarity(Rarity.Uncommon, {
    SkillCancel: ["Skill Cancel", [], "Resonance Skill Cancel", "Res Skill Cancel", "E Cancel"],
    AnimationCancel: ["Animation Cancel", [], "Anim Cancel"],
  }),
  ...rarity(Rarity.Rare, {
    SwapBack: ["Swap Back", [], { note: "return to finish the first one's attack" }],
    DoubleIntro: ["Double Intro", [], { note: "for main DPS Brant and Camellya, rarely Luuk and Suoming" }],
    LiberationCancel: ["Liberation Cancel", [], "Resonance Liberation Cancel", "Lib Cancel", "Ult Cancel",
      "Ultimate Cancel", "R Cancel"],
    HeavyCancel: ["Heavy Cancel", [], "Heavy Attack Cancel", "HA Cancel"],
    IntroScam: ["Intro Scam", [], { note: "brings lingering damage into the next WhiWa wave" }],
    EchoCancel: ["Echo Cancel", [], "Echo Swap Cancel", "Inferno Rider Cancel", "Q Cancel", "Echo Skill Cancel",
      { note: "Inferno Rider's swap cancel" }],
  }),
  ...rarity(Rarity.Elusive, {
    InstaCancel: ["Insta Cancel", [], "Instant Cancel"],
    JumpCancelCancel: ["Jump Cancel Cancel", [], "JCC",
      { note: "cancels Hiyuki's Iai into her Bitterfrost Heavy Attack" }],
    GlideCancel: ["Glide Cancel", [], "Jinhsi Glide Cancel", "Jinhsi Jump Cancel", "Jinhsi Cancel", "JJC",
      { note: "Jinhsi's" }],
    TabWheelScam: ["Tab Wheel Scam", [], "Tab Cancel",
      { note: "RIP WhiWa scam, removed in 2.8 on Nov 20, 2025" }],
    PhotoPause: ["Photo Pause", [], "Photo Cancel", "Camera Pause", "Camera Cancel",
      { note: "loaded the boss faster in ToA speedruns, removed in 2.8 on Nov 20, 2025" }],
  }),
  ...rarity(Rarity.Wuwillion, {
    RollCancel: ["Roll Cancel", [], { note: "makes Jinhsi puke instantly after a plunge" }],
  }),
});
