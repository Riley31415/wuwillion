import type { Answer } from "../answer.js";
import { CosmeticType, Kind, Rarity, Resonator, Version } from "../tags.js";

// live skins (encore.moe's character Skins) and accessories (its Model3DEquips and accessory chests, gamewith's list),
// each a tier rarer than its resonator in the skin question: naming the skin is the harder answer; the ones
// sold in the shop are purchasable (buffbuff's skin list, donatov's version previews)
export const SKINS: Answer[] = [
  {
    name: "Splashing Summer",
    tags: [
      [Kind.Skin, Rarity.Common],
      [Resonator.Carlotta, Rarity.Uncommon],
      [Kind.Purchase, Rarity.Common], [Kind.Cosmetic, Rarity.Common], [CosmeticType.Outfit, Rarity.Common]],
  },
  {
    name: "Laurel Nymph",
    tags: [
      [Kind.Skin, Rarity.Common],
      [Resonator.Changli, Rarity.Uncommon],
      [Kind.Purchase, Rarity.Common], [Kind.Cosmetic, Rarity.Common], [CosmeticType.Outfit, Rarity.Common]],
  },
  {
    name: "Peach Blossom",
    tags: [
      [Kind.Skin, Rarity.Common],
      [Resonator.Jinhsi, Rarity.Uncommon],
      [Kind.Purchase, Rarity.Common], [Kind.Cosmetic, Rarity.Common], [CosmeticType.Outfit, Rarity.Common]],
  },
  {
    name: "Perpetual Spark",
    tags: [[Kind.Skin, Rarity.Common], [Resonator.Rover, Rarity.Uncommon], [Kind.Cosmetic, Rarity.Common],
      [CosmeticType.Outfit, Rarity.Common]],
  },
  {
    name: "Purrfect Pitch",
    tags: [[Kind.Skin, Rarity.Uncommon], [Resonator.Rover, Rarity.Uncommon], [Kind.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Not Even Close",
    tags: [[Kind.Skin, Rarity.Rare], [Resonator.Rover, Rarity.Uncommon], [Kind.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Starbright Resonance",
    tags: [[Kind.Skin, Rarity.Rare], [Resonator.Rover, Rarity.Uncommon], [Kind.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Trails of Companion Stars",
    tags: [[Kind.Skin, Rarity.Rare], [Resonator.Rover, Rarity.Uncommon], [Kind.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Unfettered Dove through Day and Night",
    tags: [[Kind.Skin, Rarity.Rare], [Resonator.Rover, Rarity.Uncommon], [Kind.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  // 4.0's store accessories, "their respective" in the announcement's order (Noisy Pixel, Dec 11)
  {
    name: "Crown of Silver Thorns",
    tags: [
      [Kind.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
      [Kind.Skin, Rarity.Rare],
      [Resonator.Anna, Rarity.Uncommon]],
  },
  {
    name: "Sleepy Cat",
    tags: [
      [Kind.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
      [Kind.Skin, Rarity.Rare],
      [Resonator.Lucielle, Rarity.Uncommon]],
  },

  {
    name: "Downtown Repose",
    tags: [
      [Kind.Skin, Rarity.Rare],
      [Resonator.Zani, Rarity.Rare],
      [Kind.Purchase, Rarity.Rare], [Kind.Cosmetic, Rarity.Rare], [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Peach Parfait",
    tags: [
      [Kind.Skin, Rarity.Rare],
      [Resonator.Chisa, Rarity.Rare],
      [Kind.Purchase, Rarity.Rare], [Kind.Cosmetic, Rarity.Rare], [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Lune Noire",
    tags: [
      [Kind.Skin, Rarity.Rare],
      [Resonator.Hiyuki, Rarity.Rare],
      [Kind.Purchase, Rarity.Rare], [Version.V3_8, Rarity.Rare], [Kind.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Flaming Sakura",
    tags: [
      [Kind.Skin, Rarity.Rare],
      [Resonator.Hiyuki, Rarity.Rare],
      [Kind.Purchase, Rarity.Rare], [Version.V3_8, Rarity.Rare], [Kind.Cosmetic, Rarity.Rare],
      [CosmeticType.Accessory, Rarity.Rare]],
  },

  {
    name: "Peppermint",
    tags: [
      [Kind.Skin, Rarity.Epic],
      [Resonator.Lynae, Rarity.Epic],
      [Kind.Purchase, Rarity.Epic], [Kind.Cosmetic, Rarity.Common], [CosmeticType.Outfit, Rarity.Common]],
  },
  {
    name: "Unbound Brilliance",
    tags: [[Kind.Skin, Rarity.Epic], [Resonator.Lynae, Rarity.Epic], [Kind.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Plush Dream",
    tags: [
      [Kind.Skin, Rarity.Epic],
      [Resonator.Mornye, Rarity.Epic],
      [Kind.Purchase, Rarity.Epic], [Kind.Cosmetic, Rarity.Common], [CosmeticType.Outfit, Rarity.Common]],
  },
  {
    name: "Corner of the Star Sea",
    tags: [[Kind.Skin, Rarity.Epic], [Resonator.Mornye, Rarity.Epic], [Kind.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },

  {
    name: "Spring in Bloom",
    tags: [
      [Kind.Skin, Rarity.Legendary],
      [Resonator.Hsin, Rarity.Legendary],
      [Kind.Purchase, Rarity.Legendary],
      [Version.V3_7, Rarity.Legendary],
      [Kind.Cosmetic, Rarity.Common], [CosmeticType.Accessory, Rarity.Common],
    ],
  },
  {
    name: "Where Dreams Shine Clear",
    tags: [[Kind.Skin, Rarity.Legendary], [Resonator.Hsin, Rarity.Legendary], [Kind.Cosmetic, Rarity.Rare],
      [CosmeticType.Outfit, Rarity.Rare]],
  },
  {
    name: "Denia's Doll",
    tags: [
      [Kind.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
      [Kind.Skin, Rarity.Legendary],
      [Resonator.Denia, Rarity.Legendary]],
  },
  {
    name: "Glazed Roseate",
    tags: [
      [Kind.Skin, Rarity.Legendary],
      [Resonator.Suoming, Rarity.Legendary],
      [Kind.Purchase, Rarity.Legendary],
      [Version.V3_7, Rarity.Legendary],
      [Kind.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
    ],
  },
  {
    name: "Upon Rosy Clouds",
    tags: [
      [Kind.Skin, Rarity.Legendary],
      [Resonator.Suisui, Rarity.Legendary],
      [Kind.Purchase, Rarity.Legendary],
      [Version.V3_5, Rarity.Legendary],
      [Kind.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
    ],
  },
  // their resonators are legendary already, and the question has room for one One in a Wuwillion
  {
    name: "Cloudbloom",
    tags: [
      [Kind.Skin, Rarity.Legendary],
      [Resonator.Qingxiao, Rarity.Legendary],
      [Kind.Purchase, Rarity.Legendary],
      [Version.V3_6, Rarity.Legendary],
      [Kind.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
    ],
  },
  {
    name: "Snowpaw",
    tags: [
      [Kind.Skin, Rarity.Legendary],
      [Resonator.Jingran, Rarity.Legendary],
      [Kind.Purchase, Rarity.Legendary],
      [Version.V3_6, Rarity.Legendary],
      [Kind.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
    ],
  },
  {
    name: "Cloud Lark",
    tags: [
      [Kind.Skin, Rarity.Legendary],
      [Resonator.YangyangXuanling, Rarity.Legendary],
      [Kind.Purchase, Rarity.Legendary],
      [Version.V3_5, Rarity.Legendary],
      [Kind.Cosmetic, Rarity.Rare], [CosmeticType.Accessory, Rarity.Rare],
    ],
  },

  {
    name: "Exorcistic Adjuration",
    tags: [
      [Kind.Skin, Rarity.Wuwillion],
      [Resonator.Sanhua, Rarity.Wuwillion],
      [Kind.Purchase, Rarity.Legendary],
      [Kind.Cosmetic, Rarity.Wuwillion], [CosmeticType.Outfit, Rarity.Wuwillion]],
  },
];
