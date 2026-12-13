import type { Answer } from "../answer.js";
import { Action } from "./actions.js";
import { ActionType } from "./action-types.js";
import { Rarity } from "../tiers.js";
import { Resonator } from "./resonators.js";
import { MotionValue } from "./motion-values.js";

export const INTROS: Answer[] = [
  {
    name: Action.NowhereToRun,
    base: Rarity.Rare,
    tags: [[ActionType.IntroSkill], [MotionValue.Over500], [Resonator.Lupa]],
    aliases: ["Nowhere to Run"],
  },
  {
    name: Action.SuiteOfImmortality,
    base: Rarity.Legendary,
    tags: [[ActionType.IntroSkill], [MotionValue.Over500], [Resonator.Phrolova]],
  },
  {
    name: Action.AnsweringFormManifoldUnison,
    base: Rarity.Legendary,
    tags: [[ActionType.IntroSkill], [MotionValue.Over500], [Resonator.Hsin]],
    aliases: ["Manifold Unison"],
  },
  {
    name: Action.FurledCanopySealedDelusion,
    base: Rarity.Legendary,
    tags: [[ActionType.IntroSkill], [MotionValue.Over500], [Resonator.Suoming]],
    aliases: ["Sealed Delusion"],
  },
];
