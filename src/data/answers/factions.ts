import type { Answer } from "../answer.js";
import { Misc, Rarity, Resonator, Version } from "../tags.js";

// factions and organizations, by encore.moe's character data (Influence, profiles, stories); members as tags.
// some are places or an echo too, so they are where those are: Startorch Academy, Spacetrek Collective, the Order
// of the Deep and the Court of Savantae in topics.ts, La Guardia in echoes.ts
const R = Resonator;
export const FACTIONS: Answer[] = [
  {
    name: "the Black Shores",
    tags: [
      [Misc.Organization, Rarity.Common],
      [R.Shorekeeper, Rarity.Common],
      [R.Encore, Rarity.Common],
      [R.Galbrena, Rarity.Common],
      [R.Buling, Rarity.Common],
      [R.Camellya, Rarity.Common],
      [R.Aalto, Rarity.Common],
    ],
  },
  {
    name: "the Fractsidus",
    tags: [[Misc.Organization, Rarity.Common, "and Scar"], [R.Phrolova, Rarity.Common], [R.Denia, Rarity.Common]],
  },
  {
    name: "Midnight Rangers",
    tags: [
      [Misc.Organization, Rarity.Common],
      [R.Jiyan, Rarity.Common],
      [R.Yangyang, Rarity.Common],
    ],
  },
  {
    name: "Huaxu Academy",
    tags: [
      [Misc.Organization, Rarity.Common],
      [R.XiangliYao, Rarity.Common],
      [R.Baizhi, Rarity.Common],
      [R.Mortefi, Rarity.Common],
    ],
    aliases: ["Jinzhou Huaxu Academy", "Huaxu"],
  },

  {
    name: "The Montelli Family",
    tags: [[Misc.Organization, Rarity.Uncommon], [R.Carlotta, Rarity.Uncommon], [R.Zani, Rarity.Uncommon]],
    aliases: ["Montelli", "Montellis"],
  },
  {
    name: "The Fisalia Family",
    tags: [[Misc.Organization, Rarity.Rare], [R.Cantarella, Rarity.Uncommon]],
    aliases: ["Fisalia"],
  },
  {
    name: "Troupe of Fools",
    tags: [[Misc.Organization, Rarity.Common], [R.Brant, Rarity.Uncommon], [R.Roccia, Rarity.Uncommon]],
    aliases: ["Fool's Troupe"],
  },
  { name: "Ministry of Development", tags: [[Misc.Organization, Rarity.Rare], [R.Taoqi, Rarity.Uncommon]] },
  {
    name: "Public Security Bureau",
    tags: [[Misc.Organization, Rarity.Common], [R.Chixia, Rarity.Uncommon], [R.Yinlin, Rarity.Uncommon]],
    aliases: ["Jinzhou Patrollers", "Patrollers"],
  },

  { name: "Ghost Hounds", tags: [[Misc.Organization, Rarity.Rare], [R.Calcharo, Rarity.Rare]] },
  { name: "Liondance Troupe", tags: [[Misc.Organization, Rarity.Rare], [R.Lingyang, Rarity.Rare]] },
  {
    name: "Ministry of War",
    tags: [[Misc.Organization, Rarity.Rare], [R.Qingxiao, Rarity.Rare], [R.YangyangXuanling, Rarity.Rare]],
  },
  { name: "Ministry of Sentinel Affairs", tags: [[Misc.Organization, Rarity.Rare], [R.Suoming, Rarity.Rare]] },
  {
    name: "Zhaoming Commerce Guild",
    tags: [[Misc.Organization, Rarity.Rare], [R.Suisui, Rarity.Rare]],
    aliases: ["Commerce Guild"],
  },
  { name: "Averardo Bank", tags: [[Misc.Organization, Rarity.Rare], [R.Zani, Rarity.Rare]] },
  {
    name: "Pioneer Association",
    tags: [
      [Misc.Organization, Rarity.Rare],
      [R.Lucilla, Rarity.Rare],
      [R.Lucy, Rarity.Rare],
      [R.Qingxiao, Rarity.Rare],
    ],
  },

  { name: "Ten Seals Covenant", tags: [[Misc.Organization, Rarity.Epic], [R.Suoming, Rarity.Epic]] },
  { name: "Internal Security Agency", tags: [[Misc.Organization, Rarity.Epic], [R.Qiuyuan, Rarity.Epic]] },
  { name: "Special Response Force", tags: [[Misc.Organization, Rarity.Epic], [R.Hiyuki, Rarity.Epic]] },
  { name: "Roya Tribe", tags: [[Misc.Organization, Rarity.Epic], [R.Sigrika, Rarity.Epic]] },
  { name: "Toccata Family", tags: [[Misc.Organization, Rarity.Epic], [R.Ciaccona, Rarity.Epic]] },
  { name: "Rabelle College", tags: [[Misc.Organization, Rarity.Epic], [R.Aemeath, Rarity.Epic]] },
  { name: "Séance Society", tags: [[Misc.Organization, Rarity.Epic, "the Dollmaker's"]] },
  { name: "Mengzhou City Hall", tags: [[Misc.Organization, Rarity.Epic], [R.Hsin, Rarity.Epic]] },

  { name: "Clotho Doctors Alliance", tags: [[Misc.Organization, Rarity.Legendary], [R.Lily, Rarity.Legendary]] },
  { name: "Ministry of Holy Rituals", tags: [[Misc.Organization, Rarity.Legendary], [R.Phoebe, Rarity.Legendary]] },
  { name: "Office of Legacy Talismans", tags: [[Misc.Organization, Rarity.Legendary], [R.Hiyuki, Rarity.Legendary]] },
  { name: "the Senate", tags: [[Misc.Organization, Rarity.Legendary, "Septimont's"]] },
  { name: "Decree Council", tags: [[Misc.Organization, Rarity.Legendary, "Jinzhou's"]] },
  { name: "Justice Commission", tags: [[Misc.Organization, Rarity.Legendary, "Mingting's"]] },
  { name: "Photography Fan Club", tags: [[Misc.Organization, Rarity.Legendary, "a Startorch club"]] },
  // announced for 4.0 (Noisy Pixel, Dec 11)
  {
    name: "Goldrunners",
    tags: [
      [Misc.Organization, Rarity.Legendary, "Sierra Buffalo's"],
      [Version.V4_0, Rarity.Legendary],
    ],
  },

  // the delivery company whose ads run through half the cast's stories, and whose Navigator is Lumi
  {
    name: "Lollo Logistics",
    tags: [[Misc.Organization, Rarity.Wuwillion], [R.Lumi, Rarity.Wuwillion]],
    aliases: ["Lollo"],
  },
];
