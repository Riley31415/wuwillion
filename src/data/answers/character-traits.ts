import type { Answer } from "../answer.js";

/** who a story character is, or what became of them, by the story's end so far */
export enum CharacterTrait {
  /** a named non-playable character the story gives a Forte, Resonance ability or Tacet Mark */
  NpcResonator = "a non-playable Resonator",
  Dead = "dead",
  /** by the game's own word: a Resonator profile or story text */
  Centenarian = "at least 100 years old",
}

export const CHARACTER_TRAITS: Answer[] = [
  { name: CharacterTrait.NpcResonator, tags: [] },
  { name: CharacterTrait.Dead, tags: [] },
  { name: CharacterTrait.Centenarian, tags: [] },
];
