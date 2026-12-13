import type { Answer } from "../answer.js";

/** the body a model is built on, from the game data's asset paths (.../<Body>/<dev name>/) */
export enum Model {
  FemaleS = "Female S model",
  FemaleMS = "Female MS model",
  FemaleM = "Female M model",
  FemaleXL = "Female XL model",
  FemaleZ = "Female Z model",
  FemaleZ2 = "Female Z2 model",
  MaleS = "Male S model",
  MaleM = "Male M model",
  MaleXL = "Male XL model",
}

export const MODELS: Answer[] = [
  { name: Model.FemaleS, tags: [] },
  { name: Model.FemaleMS, tags: [] },
  { name: Model.FemaleM, tags: [] },
  { name: Model.FemaleXL, tags: [] },
  { name: Model.FemaleZ, tags: [] },
  { name: Model.FemaleZ2, tags: [] },
  { name: Model.MaleS, tags: [] },
  { name: Model.MaleM, tags: [] },
  { name: Model.MaleXL, tags: [] },
];
