import type { Answer } from "../answer.js";

/** what a Resonator has or does: more than one may apply */
export enum ResonatorTrait {
  Movement = "movement mechanic",
  /** its kit text calls one of its attacks a Coordinated Attack (a Resonance Chain's too); a buff to others' is not
   *  one (Youhu, Jinhsi) */
  CoordinatedAttack = "has a Coordinated Attack",
  MultiLiberation = "casts more than one Liberation a rotation",
}

export const RESONATOR_TRAITS: Answer[] = [
  { name: ResonatorTrait.Movement, tags: [] },
  { name: ResonatorTrait.CoordinatedAttack, tags: [] },
  { name: ResonatorTrait.MultiLiberation, tags: [] },
];
