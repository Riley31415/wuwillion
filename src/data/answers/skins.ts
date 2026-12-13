import type { Answer } from "../answer.js";
import { CosmeticType, Misc, Rarity, Resonator, Version } from "../tags.js";

// live skins (encore.moe's character Skins) and accessories (its Model3DEquips and accessory chests, gamewith's list),
// each a tier rarer than its resonator in the skin question: naming the skin is the harder answer; the ones
// sold in the shop are purchasable (buffbuff's skin list, donatov's version previews)
export const SKINS: Answer[] = [
  {
    name: "Splashing Summer",
    tags: [
      [Misc.Skin, Rarity.Common],
      [Resonator.Carlotta, Rarity.Uncommon],
      [Misc.Purchase, Rarity.Common], [Misc.Cosmetic, Rarity.Common], [CosmeticType.Outfit, Rarity.Common]],
  },
  {
    name: "Laurel Nymph",
    tags: [
      [Misc.Skin, Rarity.Common],
      [Resonator.Changli, Rarity.Uncommon],
      [Misc.Purchase, Rarity.Common], [Misc.Cosmetic, Rarity.Common], [CosmeticType.Outfit, Rarity.Common]],
  },
  {
    name: "Peach Blossom",
    tags: [
      [Misc.Skin, Rarity.Common],
      [Resonator.Jinhsi, Rarity.Uncommon],
      [Misc.Purchase, Rarity.Common], [Misc.Cosmetic, Rarity.Common], [CosmeticType.Outfit, Rarity.Common]],
  },
  {
    name: "Perpetual Spark",
    tags: [[Misc.Skin, Rarity.Common], [Resonator.Rover, Rarity.Uncommon], [Misc.Cosmetic, Rarity.Common],
      [CosmeticType.Outfit, Rarity.Common]],
  },
  {
    name: "Purrfect Pitch",
    tags: [[Misc.Skin, Rarity.Uncommon], [Resonator.Rover, Rarity.Uncommon], [Misc.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Not Even Close",
    tags: [[Misc.Skin, Rarity.Rare], [Resonator.Rover, Rarity.Uncommon], [Misc.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Starbright Resonance",
    tags: [[Misc.Skin, Rarity.Rare], [Resonator.Rover, Rarity.Uncommon], [Misc.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Trails of Companion Stars",
    tags: [[Misc.Skin, Rarity.Rare], [Resonator.Rover, Rarity.Uncommon], [Misc.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Unfettered Dove through Day and Night",
    tags: [[Misc.Skin, Rarity.Rare], [Resonator.Rover, Rarity.Uncommon], [Misc.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  // 4.0's store accessories, "their respective" in the announcement's order (Noisy Pixel, Dec 11)
  {
    name: "Crown of Silver Thorns",
    tags: [
      [Misc.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
      [Misc.Skin, Rarity.Rare],
      [Resonator.Anna, Rarity.Uncommon]],
  },
  {
    name: "Sleepy Cat",
    tags: [
      [Misc.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
      [Misc.Skin, Rarity.Rare],
      [Resonator.Lucielle, Rarity.Uncommon]],
  },

  {
    name: "Downtown Repose",
    tags: [
      [Misc.Skin, Rarity.Rare],
      [Resonator.Zani, Rarity.Rare],
      [Misc.Purchase, Rarity.Rare], [Misc.Cosmetic, Rarity.Rare], [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Peach Parfait",
    tags: [
      [Misc.Skin, Rarity.Rare],
      [Resonator.Chisa, Rarity.Rare],
      [Misc.Purchase, Rarity.Rare], [Misc.Cosmetic, Rarity.Rare], [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Lune Noire",
    tags: [
      [Misc.Skin, Rarity.Rare],
      [Resonator.Hiyuki, Rarity.Rare],
      [Misc.Purchase, Rarity.Rare], [Version.V3_8, Rarity.Rare], [Misc.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Flaming Sakura",
    tags: [
      [Misc.Skin, Rarity.Rare],
      [Resonator.Hiyuki, Rarity.Rare],
      [Misc.Purchase, Rarity.Rare], [Version.V3_8, Rarity.Rare], [Misc.Cosmetic, Rarity.Rare],
      [CosmeticType.Accessory, Rarity.Rare]],
  },

  {
    name: "Peppermint",
    tags: [
      [Misc.Skin, Rarity.Epic],
      [Resonator.Lynae, Rarity.Epic],
      [Misc.Purchase, Rarity.Epic], [Misc.Cosmetic, Rarity.Common], [CosmeticType.Outfit, Rarity.Common]],
  },
  {
    name: "Unbound Brilliance",
    tags: [[Misc.Skin, Rarity.Epic], [Resonator.Lynae, Rarity.Epic], [Misc.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Plush Dream",
    tags: [
      [Misc.Skin, Rarity.Epic],
      [Resonator.Mornye, Rarity.Epic],
      [Misc.Purchase, Rarity.Epic], [Misc.Cosmetic, Rarity.Common], [CosmeticType.Outfit, Rarity.Common]],
  },
  {
    name: "Corner of the Star Sea",
    tags: [[Misc.Skin, Rarity.Epic], [Resonator.Mornye, Rarity.Epic], [Misc.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },

  {
    name: "Spring in Bloom",
    tags: [
      [Misc.Skin, Rarity.Legendary],
      [Resonator.Hsin, Rarity.Legendary],
      [Misc.Purchase, Rarity.Legendary],
      [Version.V3_7, Rarity.Legendary],
      [Misc.Cosmetic, Rarity.Common], [CosmeticType.Accessory, Rarity.Common],
    ],
  },
  {
    name: "Where Dreams Shine Clear",
    tags: [[Misc.Skin, Rarity.Legendary], [Resonator.Hsin, Rarity.Legendary], [Misc.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Denia's Doll",
    tags: [
      [Misc.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
      [Misc.Skin, Rarity.Legendary],
      [Resonator.Denia, Rarity.Legendary]],
  },
  {
    name: "Glazed Roseate",
    tags: [
      [Misc.Skin, Rarity.Legendary],
      [Resonator.Suoming, Rarity.Legendary],
      [Misc.Purchase, Rarity.Legendary],
      [Version.V3_7, Rarity.Legendary],
      [Misc.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
    ],
  },
  {
    name: "Upon Rosy Clouds",
    tags: [
      [Misc.Skin, Rarity.Legendary],
      [Resonator.Suisui, Rarity.Legendary],
      [Misc.Purchase, Rarity.Legendary],
      [Version.V3_5, Rarity.Legendary],
      [Misc.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
    ],
  },
  // their resonators are legendary already, and the question has room for one One in a Wuwillion
  {
    name: "Cloudbloom",
    tags: [
      [Misc.Skin, Rarity.Legendary],
      [Resonator.Qingxiao, Rarity.Legendary],
      [Misc.Purchase, Rarity.Legendary],
      [Version.V3_6, Rarity.Legendary],
      [Misc.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
    ],
  },
  {
    name: "Snowpaw",
    tags: [
      [Misc.Skin, Rarity.Legendary],
      [Resonator.Jingran, Rarity.Legendary],
      [Misc.Purchase, Rarity.Legendary],
      [Version.V3_6, Rarity.Legendary],
      [Misc.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
    ],
  },
  {
    name: "Cloud Lark",
    tags: [
      [Misc.Skin, Rarity.Legendary],
      [Resonator.YangyangXuanling, Rarity.Legendary],
      [Misc.Purchase, Rarity.Legendary],
      [Version.V3_5, Rarity.Legendary],
      [Misc.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
    ],
  },

  {
    name: "Exorcistic Adjuration",
    tags: [
      [Misc.Skin, Rarity.Wuwillion],
      [Resonator.Sanhua, Rarity.Wuwillion],
      [Misc.Purchase, Rarity.Legendary],
      [Misc.Cosmetic, Rarity.Wuwillion], [CosmeticType.Outfit, Rarity.Wuwillion]],
  },
];
