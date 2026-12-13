import type { Answer } from "../answer.js";

export enum Element {
  Glacio = "Glacio",
  Fusion = "Fusion",
  Electro = "Electro",
  Aero = "Aero",
  Spectro = "Spectro",
  Havoc = "Havoc",
}

export const ELEMENTS: Answer[] = [
  { name: Element.Glacio, tags: [] },
  { name: Element.Fusion, tags: [] },
  { name: Element.Electro, tags: [] },
  { name: Element.Aero, tags: [] },
  { name: Element.Spectro, tags: [] },
  { name: Element.Havoc, tags: [] },
];
