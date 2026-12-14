import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const INTROS: Entry[] = [
  {
    thing: Thing.NowhereToRun,
    base: Rarity.Rare,
    aliases: ["Nowhere to Run"],
  },
  {
    thing: Thing.SuiteOfImmortality,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.AnsweringFormManifoldUnison,
    base: Rarity.Legendary,
    aliases: ["Manifold Unison"],
  },
  {
    thing: Thing.FurledCanopySealedDelusion,
    base: Rarity.Legendary,
    aliases: ["Sealed Delusion"],
  },
];
