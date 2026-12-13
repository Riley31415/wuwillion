import { Rarity } from "./tags.js";

export interface TierInfo {
  stars: number;
  label: string;
  /** how far a hit at this rarity takes the peeb down: a dive's score is its depth */
  metres: number;
  color: string;
  /** the square a shared result shows for a hit at this rarity */
  emoji: string;
  /** of the prompts divers meet, the share that ends at this rarity: a model (there are no real scores yet), for the
   * end's curve; a 200 m average dive */
  share: number;
}

// 1★ is what everyone says, 6★ is one answer per question; colours follow the game's rarities, the 6★ the redder
// gold of its convene reveal
export const TIERS: Record<Rarity, TierInfo> = {
  [Rarity.Miss]: { stars: 0, label: "Time's up", metres: 0, color: "#8f95a3", emoji: "⬛", share: 0.07 },
  [Rarity.Common]: { stars: 1, label: "Common", metres: 10, color: "#a3a9b4", emoji: "⬜", share: 0.12 },
  [Rarity.Uncommon]: { stars: 2, label: "Too Clever", metres: 20, color: "#6fc795", emoji: "🟩", share: 0.22 },
  [Rarity.Rare]: { stars: 3, label: "Rare", metres: 35, color: "#62a4ee", emoji: "🟦", share: 0.24 },
  [Rarity.Epic]: { stars: 4, label: "Epic", metres: 60, color: "#b98cf0", emoji: "🟪", share: 0.18 },
  [Rarity.Legendary]: { stars: 5, label: "Legendary", metres: 85, color: "#ecbd55", emoji: "🟨", share: 0.12 },
  [Rarity.Wuwillion]: {
    stars: 6, label: "One in a Wuwillion", metres: 100, color: "#ff7048", emoji: "🟧", share: 0.05,
  },
};

export const starText = (rarity: Rarity): string => "★".repeat(TIERS[rarity].stars);
