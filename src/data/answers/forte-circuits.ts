import type { Answer } from "../answer.js";
import { Action } from "./actions.js";
import { ActionType } from "./action-types.js";
import { Rarity } from "../tiers.js";
import { Resonator } from "./resonators.js";
import { MotionValue } from "./motion-values.js";

export const FORTE_CIRCUITS: Answer[] = [
  {
    name: Action.PerceptionDrain,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.Cantarella, Rarity.Uncommon]],
  },
  {
    name: Action.ReturnedFromAshes,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.Brant, Rarity.Uncommon]],
  },
  {
    name: Action.LawOfReigns,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.XiangliYao, Rarity.Uncommon]],
  },
  {
    name: Action.Overshock,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.RoverElectro, Rarity.Uncommon]],
  },
  {
    name: Action.HeavensReckoning,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.Qingxiao]],
  },
  {
    name: Action.DanceWithTheWolf,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.Lupa]],
  },
  {
    name: Action.DanceWithTheWolfClimax,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.Lupa]],
  },
  {
    name: Action.LearnMyTrueName,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.Sigrika]],
  },
  {
    name: Action.RunicOutburst,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.Sigrika]],
  },
  {
    name: Action.VisualImpact,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.Lynae]],
  },
  {
    name: Action.AbsolutionLitany,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.Phoebe]],
  },
  {
    name: Action.UmbraLifetaker,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.RoverHavoc]],
    aliases: ["Lifetaker"],
  },
  {
    name: Action.UnboundFlow,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.RoverAero]],
  },
  {
    name: Action.UndyingSunlightPlunge,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.Augusta]],
  },
  {
    name: Action.UmbralCanopyEngravedHeart,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.Suoming]],
    aliases: ["Engraved Heart"],
  },
  {
    name: Action.AnsweringFormRealmProtector,
    base: Rarity.Rare,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.Hsin]],
    aliases: ["Realm Protector"],
  },
  {
    name: Action.IlluminingFormStillingAllHorizons,
    base: Rarity.Legendary,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.Hsin]],
    aliases: ["Stilling All Horizons"],
  },
  {
    name: Action.IlluminousEpiphany,
    base: Rarity.Legendary,
    tags: [
      [ActionType.ForteCircuit], [MotionValue.Over500, undefined, "with buff Incandescence"], [Resonator.Jinhsi],
    ],
  },
  {
    name: Action.CrescentDivinity,
    base: Rarity.Legendary,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.Jinhsi]],
  },
  {
    name: Action.MovementOfFateAndFinality,
    base: Rarity.Legendary,
    tags: [[ActionType.ForteCircuit], [MotionValue.Over500], [Resonator.Phrolova]],
  },
];
