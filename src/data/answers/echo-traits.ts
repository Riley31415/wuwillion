import type { Answer } from "../answer.js";

/** what an echo has or does: more than one may apply */
export enum EchoTrait {
  /** a released "Nightmare: X" form, and the echo it is of (Kelpie and Adam Smasher have only that form) */
  Nightmare = "has a Nightmare form",
  /** a released "Phantom: X" skin of the echo or of its Nightmare form; its note the first patch whose game data
   *  (github.com/Arikatsu/WutheringWaves_Data, a branch a patch, phantomitem.json) holds it */
  Phantom = "has a Phantom skin",
}

export const ECHO_TRAITS: Answer[] = [
  { name: EchoTrait.Nightmare, tags: [] },
  { name: EchoTrait.Phantom, tags: [] },
];
