import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";

/** the profile avatars */
export enum Avatar {
  OutstandingCommander = "Outstanding Commander",
  PostDoomsdayCoffee = "Post-Doomsday Coffee",
  TDTerminator = "TD Terminator",
}

// the profile avatars
export const AVATARS: Answer[] = [
  { name: Avatar.OutstandingCommander, base: Rarity.Legendary, tags: [] },
  { name: Avatar.PostDoomsdayCoffee, base: Rarity.Legendary, tags: [] },
  { name: Avatar.TDTerminator, base: Rarity.Legendary, tags: [] },
];
