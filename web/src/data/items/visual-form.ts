import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { Resonator } from "./resonator.js";
import { ResonatorType } from "./resonator-type.js";
import { Version } from "./version.js";

// a visual form: a Resonator's body or look visibly changed, even a little (a weapon or summon alone is not); a being
// of its own is a companion (companions.ts). One built on a body of its own names it
export const VisualForm = things(Group.VisualForm, {
  FleurdelysVisualForm: ["Fleurdelys", [Resonator.Cartethyia, [ResonatorType.FemaleZ, Rarity.Uncommon], Version.V2_2],
    { note: "her other self" }],
  AemeathMech: ["Aemeath's Mech", [Resonator.Aemeath, [ResonatorType.FemaleZ2, Rarity.Uncommon], Version.V3_1],
    "Aemeath Mech", "Mech", { note: "a mech" }],
  ...rarity(Rarity.Uncommon, {
    MoonFox: ["Moon Fox", [Resonator.Hsin, Version.V3_7], { note: "a fox" }],
    InfernoMode: ["Inferno Mode", [Resonator.Zani], { note: "her tie off and burning white hair" }],
  }),
  ...rarity(Rarity.Rare, {
    StridingLion: ["Striding Lion", [Resonator.Lingyang, Version.V2_4], { note: "a lion's head" }],
    BlossomMode: ["Blossom Mode", [Resonator.Camellya, Version.V1_4], { note: "vines and flowers" }],
    UnboundForm: ["Unbound Form", [Resonator.Shorekeeper], { note: "a butterfly" }],
    DarkSurge: ["Dark Surge", [Resonator.RoverHavoc], { note: "wings" }],
    BreakdownForm: ["Breakdown Form", [Resonator.Denia], { note: "a Threnodian form" }],
    NewMoon: ["New Moon", [Resonator.Iuno, Version.V2_6], "Lunar Cycle - New Moon",
      { note: "her Lunar Cycle's other state" }],
    EclipsePhantomVisualForm: ["Eclipse Phantom", [Resonator.Anna, Version.V4_0], "Crescent Moon Form",
      { note: "her Crescent Moon form" }],
    Incarnation: ["Incarnation", [Resonator.Jinhsi, Version.V2_4], { note: "dragon horns" }],
    DemonHypostasis: ["Demon Hypostasis", [Resonator.Galbrena, Version.V2_7], { note: "wings" }],
    ForeclaimedSelfVisualForm: ["Foreclaimed Self", [Resonator.Hiyuki], { note: "a blue form" }],
  }),
  ...rarity(Rarity.Elusive, {
    Yinghuo: ["Yinghuo", [Resonator.Jingran], { note: "white hair" }],
    InksplashOfMind: ["Inksplash of Mind", [Resonator.Qiuyuan, Version.V2_7],
      { note: "once his Swordster's Soliloquy is full" }],
    // only at a Sequence
    DigitalGhost2D: ["2D Digital Ghost", [Resonator.Aemeath], "Digital Ghost",
      { note: "S5: for 5 seconds after a fatal blow" }],
    EternalHypostasis: ["Eternal Hypostasis", [Resonator.Galbrena], { note: "S6: what Demon Hypostasis becomes" }],
  }),
  ...rarity(Rarity.Wuwillion, {
    AntlerAndMask: ["Antler & Mask", [Resonator.Sigrika, Version.V3_2], "Antlers", "Antler and Mask",
      "Antlers and Mask", { note: "antlers and a mask" }],
  }),
});
