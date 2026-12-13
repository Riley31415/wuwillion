import type { Answer } from "../answer.js";
import { CosmeticType, Kind, Rarity, Version } from "../tags.js";

// things bought with money in the shop, through 3.8: names as encore.moe's item list has them, prices from the PS
// Store and top-up guides (ldshop, slyraf, donatov), which disagree on a few; Lunite and the paid skins are elsewhere
const P = Kind.Purchase;
export const PURCHASES: Answer[] = [
  {
    name: "Lunite Subscription", tags: [[P, Rarity.Common, "monthly pass"]],
    aliases: ["Monthly Pass", "Monthly Card", "Lunite Sub"],
  },
  {
    name: "Pioneer Podcast", tags: [[P, Rarity.Common, "battle pass"]],
    aliases: ["Battle Pass", "BP", "Podcast"],
  },
  { name: "Insider Channel", tags: [[P, Rarity.Common, "Pioneer Podcast paid tier"]], aliases: ["Insider"] },
  {
    name: "Connoisseur Channel", tags: [[P, Rarity.Common, "Pioneer Podcast top tier"]],
    aliases: ["Connoisseur"],
  },

  {
    name: "Weekly Subscription", tags: [[P, Rarity.Rare, "weekly pass"]],
    aliases: ["Weekly Pass", "New Voyage Weekly Subscription"],
  },
  { name: "60 Lunites", tags: [[P, Rarity.Uncommon, "$0.99 top-up"]], aliases: ["60 Lunite", "Lunite x60"] },
  { name: "300 Lunites", tags: [[P, Rarity.Uncommon, "$4.99 top-up"]], aliases: ["300 Lunite", "Lunite x300"] },
  { name: "6480 Lunites", tags: [[P, Rarity.Uncommon, "$99.99 top-up"]], aliases: ["6480 Lunite", "Lunite x6480"] },

  { name: "980 Lunites", tags: [[P, Rarity.Uncommon, "$14.99 top-up"]], aliases: ["980 Lunite", "Lunite x980"] },
  { name: "1980 Lunites", tags: [[P, Rarity.Uncommon, "$29.99 top-up"]], aliases: ["1980 Lunite", "Lunite x1980"] },
  { name: "3280 Lunites", tags: [[P, Rarity.Uncommon, "$49.99 top-up"]], aliases: ["3280 Lunite", "Lunite x3280"] },
  // its price only from a game8 search snippet (game8 refuses a fetch)
  {
    name: "\"Dawn upon Thorns\" Set",
    tags: [
      [Kind.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare], [CosmeticType.Glider, Rarity.Rare],
      [P, Rarity.Rare],
      [Version.V2_4, Rarity.Rare],
    ],
    aliases: ["Dawn upon Thorns"],
  },
  {
    name: "Awakening Bundle", tags: [[P, Rarity.Rare, "pre-order bundle"]],
    aliases: ["Pre-order Bundle"],
  },
  {
    name: "QUEEN",
    tags: [[Kind.Cosmetic, Rarity.Rare], [CosmeticType.BikeLivery, Rarity.Rare],
      [P, Rarity.Rare, "Persona 5 Royal, blue"]],
    aliases: ["Queen Bundle", "Queen Livery"],
  },
  {
    name: "VIOLET",
    tags: [[Kind.Cosmetic, Rarity.Rare], [CosmeticType.BikeLivery, Rarity.Rare],
      [P, Rarity.Rare, "Persona 5 Royal, red"]],
    aliases: ["Violet Bundle", "Violet Livery"],
  },
  {
    name: "Nightveil Piercer Model Set",
    tags: [[Kind.Cosmetic, Rarity.Rare], [CosmeticType.BikeLivery, Rarity.Rare],
      [P, Rarity.Rare], [Version.V3_5, Rarity.Rare]],
    aliases: ["Nightveil Piercer"],
  },
  { name: "New Voyage Starter Pack", tags: [[P, Rarity.Rare, "starter pack"]] },
  { name: "Returnee's Radiant Aid", tags: [[P, Rarity.Rare, "returning-player pack"]] },
  { name: "Traveler's EXP Aid", tags: [[P, Rarity.Rare, "weekly EXP pack"]] },
  { name: "Sage's EXP Support", tags: [[P, Rarity.Rare, "per-version EXP pack"]] },

  { name: "Gardener's Aid", tags: [[P, Rarity.Epic, "weekly supply pack"]] },
  { name: "Blake Bloom's Aid", tags: [[P, Rarity.Epic, "per-version supply pack"]] },
  { name: "Sage's Solvent Aid", tags: [[P, Rarity.Epic, "Crystal Solvent pack"]] },
  {
    name: "TARD-E's Monthly Aid", tags: [[P, Rarity.Epic, "monthly Tide pack"]],
    aliases: ["TARD-E Monthly Aid"],
  },
  {
    name: "Shaftpost Yard's Monthly Aid", tags: [[P, Rarity.Epic, "monthly Tide pack"]],
    aliases: ["Shaftpost Monthly Aid"],
  },
  {
    name: "Truthseeker's Radiant Collection", tags: [[P, Rarity.Epic, "Astrite and Radiant Tide pack"]],
    aliases: ["Truthseeker's Radiant Collection I", "Truthseeker's Radiant Collection II",
      "Truthseeker's Radiant Collection III"],
  },
  { name: "Truthseeker's Forging Collection", tags: [[P, Rarity.Epic, "Astrite and Forging Tide pack"]] },
  {
    name: "Renegade's Dreamcatcher Collection",
    tags: [
      [P, Rarity.Epic, "Cyberpunk collab Tide pack"],
      [Version.V3_4, Rarity.Epic],
    ],
  },
  {
    name: "Renegade's Shadowforge Collection",
    tags: [
      [P, Rarity.Epic, "Cyberpunk collab weapon Tide pack"],
      [Version.V3_4, Rarity.Epic],
    ],
    aliases: ["Renegade's Shadowforge Collection I", "Renegade's Shadowforge Collection II"],
  },
  {
    name: "Crystal Sky Chassis Set",
    tags: [[Kind.Cosmetic, Rarity.Rare], [CosmeticType.ChassisMod, Rarity.Rare], [CosmeticType.BikeLivery, Rarity.Rare],
      [P, Rarity.Epic], [Version.V3_3, Rarity.Epic]],
    aliases: ["Crystal Sky"],
  },
  { name: "Pioneer's Special Bounty", tags: [[P, Rarity.Epic, "small packs, I to VII"]] },

  {
    name: "Jade Steed's Radiant Chest", tags: [[P, Rarity.Legendary, "Astrite and Radiant Tide pack"]],
    aliases: ["Jade Steed's Chest", "Jade Steed's Forging Chest"],
  },
  {
    name: "Spacetrek Prep Protocol", tags: [[P, Rarity.Legendary, "ascension material pack"]],
    aliases: ["Space Trek Preparation Protocol"],
  },
  { name: "Astro-Calibration Protocol", tags: [[P, Rarity.Legendary, "Astrite and Radiant Tide pack"]] },
  {
    name: "Truthseeker's Battlesong Collection",
    tags: [[P, Rarity.Legendary, "weekly boss material pack"]],
  },
  {
    name: "Blake Bloom's Data Aid",
    tags: [[P, Rarity.Legendary, "Echo pack, removed"], [Version.V1_x, Rarity.Legendary]],
  },
  {
    name: "Golden Coffee Ring",
    tags: [
      [Kind.Cosmetic, Rarity.Epic], [CosmeticType.ChatTheme, Rarity.Epic],
      [P, Rarity.Legendary],
      [Version.V3_3, Rarity.Legendary],
    ],
  },
  {
    name: "Hsin and Moon",
    tags: [[Kind.Cosmetic, Rarity.Epic], [CosmeticType.ChatTheme, Rarity.Epic],
      [P, Rarity.Legendary, "a chibi Hsin"], [Version.V3_7, Rarity.Legendary]],
  },

  // tied to the real concert tour; its Purrfect Pitch also came free with a ticket code
  {
    name: "To the New World - World Tour Concert Pack",
    tags: [
      [P, Rarity.Wuwillion, "with Rover's Purrfect Pitch"],
      [Version.V3_5, Rarity.Wuwillion],
    ],
    aliases: ["World Tour Concert Pack", "Concert Pack"],
  },
];
