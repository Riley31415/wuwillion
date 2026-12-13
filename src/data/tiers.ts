/** How readily players name an answer: its stars are its place here, its points and colour in tiers.ts. */
export enum Rarity {
  /** no answer: time ran out */
  Miss = "miss",
  Common = "common",
  Uncommon = "uncommon",
  Rare = "rare",
  // merged into Legendary: back in, the scale is 6★ again and the 6★ reveal and cue play for a Wuwillion
  // Epic = "epic",
  Legendary = "legendary",
  Wuwillion = "wuwillion",
}

export interface TierInfo {
  /** its place in Rarity, the miss 0 */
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

// 1★ is what everyone says, the top one answer per question; colours follow the game's 1★ to 5★
const INFO: Record<Rarity, Omit<TierInfo, "stars">> = {
  [Rarity.Miss]: { label: "Time's up", metres: 0, color: "#8f95a3", emoji: "⬛", share: 0.08 },
  [Rarity.Common]: { label: "Common", metres: 10, color: "#a3a9b4", emoji: "⬜", share: 0.23 },
  [Rarity.Uncommon]: { label: "Too Clever", metres: 30, color: "#6fc795", emoji: "🟩", share: 0.22 },
  [Rarity.Rare]: { label: "Rare", metres: 50, color: "#62a4ee", emoji: "🟦", share: 0.25 },
  // [Rarity.Epic]: { label: "Epic", metres: 60, color: "#b98cf0", emoji: "🟪", share: 0.18 },
  [Rarity.Legendary]: { label: "Legendary", metres: 80, color: "#b98cf0", emoji: "🟪", share: 0.17 },
  [Rarity.Wuwillion]: { label: "One in a Wuwillion", metres: 100, color: "#ecbd55", emoji: "🟨", share: 0.05 },
};

export const TIERS = Object.fromEntries(
  Object.values(Rarity).map((r, stars) => [r, { ...INFO[r], stars }]),
) as Record<Rarity, TierInfo>;

export const starText = (rarity: Rarity): string => "★".repeat(TIERS[rarity].stars);
