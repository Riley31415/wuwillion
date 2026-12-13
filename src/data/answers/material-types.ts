import type { Answer } from "../answer.js";

export enum MaterialType {
  EnemyDrop = "enemy drop",
  BossDrop = "boss drop",
  WeeklyBossDrop = "weekly boss",
  Flower = "flower",
  ForgeryDrop = "Forgery",
  SynthesisMaterial = "Synthesis",
  ResonatorExp = "Resonator EXP",
  WeaponExp = "weapon EXP",
  EchoExp = "Echo EXP",
  EchoModding = "Echo modding",
  EchoTuning = "Echo tuning",
}

export const MATERIAL_TYPES: Answer[] = [
  { name: MaterialType.EnemyDrop, tags: [] },
  { name: MaterialType.BossDrop, tags: [] },
  { name: MaterialType.WeeklyBossDrop, tags: [] },
  { name: MaterialType.Flower, tags: [] },
  { name: MaterialType.ForgeryDrop, tags: [] },
  { name: MaterialType.SynthesisMaterial, tags: [] },
  { name: MaterialType.ResonatorExp, tags: [] },
  { name: MaterialType.WeaponExp, tags: [] },
  { name: MaterialType.EchoExp, tags: [] },
  { name: MaterialType.EchoModding, tags: [] },
  { name: MaterialType.EchoTuning, tags: [] },
];
