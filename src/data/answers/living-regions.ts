import type { Answer } from "../answer.js";

/** where a resonator lives now, its home or its work, in the same nations */
export enum LivingRegion {
  InHuanglong = "living in Huanglong",
  InMengzhou = "living in Mengzhou",
  InTheBlackShores = "living in the Black Shores",
  InRinascita = "living in Rinascita",
  InSeptimont = "living in Septimont",
  InLahaiRoi = "living in Lahai-Roi",
  InAshinohara = "living in Ashinohara",
  InNightCity = "living in Night City",
  InTheNewFederation = "living in the New Federation",
}

export const LIVING_REGIONS: Answer[] = [
  { name: LivingRegion.InHuanglong, tags: [] },
  { name: LivingRegion.InMengzhou, tags: [] },
  { name: LivingRegion.InTheBlackShores, tags: [] },
  { name: LivingRegion.InRinascita, tags: [] },
  { name: LivingRegion.InSeptimont, tags: [] },
  { name: LivingRegion.InLahaiRoi, tags: [] },
  { name: LivingRegion.InAshinohara, tags: [] },
  { name: LivingRegion.InNightCity, tags: [] },
  { name: LivingRegion.InTheNewFederation, tags: [] },
];
