import type { Answer } from "../answer.js";

/** where a resonator was born or raised, as the nation questions group them */
export enum OriginRegion {
  FromHuanglong = "from Huanglong",
  FromMengzhou = "from Mengzhou",
  FromTheBlackShores = "from the Black Shores",
  FromRinascita = "from Rinascita",
  FromSeptimont = "from Septimont",
  FromLahaiRoi = "from Lahai-Roi",
  FromAshinohara = "from Ashinohara",
  FromNightCity = "from Night City",
  FromTheNewFederation = "from the New Federation",
}

export const ORIGIN_REGIONS: Answer[] = [
  { name: OriginRegion.FromHuanglong, tags: [] },
  { name: OriginRegion.FromMengzhou, tags: [] },
  { name: OriginRegion.FromTheBlackShores, tags: [] },
  { name: OriginRegion.FromRinascita, tags: [] },
  { name: OriginRegion.FromSeptimont, tags: [] },
  { name: OriginRegion.FromLahaiRoi, tags: [] },
  { name: OriginRegion.FromAshinohara, tags: [] },
  { name: OriginRegion.FromNightCity, tags: [] },
  { name: OriginRegion.FromTheNewFederation, tags: [] },
];
