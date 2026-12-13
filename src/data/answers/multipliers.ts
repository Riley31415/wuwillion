import type { Answer } from "../answer.js";
import { Misc, Rarity, Resonator, SkillTrait, SkillType } from "../tags.js";

export const MULTIPLIERS: Answer[] = [
  // attacks of at least 500% DMG Multiplier at skill Lv 10, every hit of one press summed (phrololab's kits), the
  // sub-move that carries it as the answer; a kit's own multiplier buffs count, Sequence nodes and teammates don't
  {
    name: "Ephemeral",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Camellya, Rarity.Common],
    ],
  },
  {
    name: "Fatal Finale",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Carlotta, Rarity.Common],
    ],
  },
  {
    name: "Emerald Storm: Finale",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.EnhancedLiberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Jiyan, Rarity.Common],
    ],
  },
  {
    name: "Death Messenger",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Calcharo, Rarity.Common],
    ],
  },
  {
    name: "Imminent Oblivion",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Carlotta, Rarity.Common],
    ],
  },

  {
    name: "Perception Drain",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Cantarella, Rarity.Uncommon],
    ],
  },
  {
    name: "The Last Stand",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Zani, Rarity.Uncommon],
    ],
  },
  {
    name: "Sublime is the Sun",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Augusta, Rarity.Uncommon],
    ],
  },
  {
    name: "Sword of Eternal Oath",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Augusta, Rarity.Uncommon],
    ],
  },
  {
    name: "Quadruple Downbeat",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Ciaccona, Rarity.Uncommon],
    ],
  },
  {
    name: "Heavenfall Edict: Finale",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Aemeath, Rarity.Uncommon],
    ],
  },
  {
    name: "Heavenfall Edict: Overdrive",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Aemeath, Rarity.Uncommon],
    ],
  },
  {
    name: "Returned from Ashes",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Brant, Rarity.Uncommon],
    ],
  },
  {
    name: "Cosmos Rupture",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Encore, Rarity.Uncommon],
    ],
  },
  {
    name: "Flaming Sacrifice",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Changli, Rarity.Uncommon],
    ],
  },
  {
    name: "Law of Reigns",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.XiangliYao, Rarity.Uncommon],
    ],
  },
  {
    name: "Overshock",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.RoverElectro, Rarity.Uncommon],
    ],
  },
  {
    name: "Pillars Across Heaven",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Hsin, Rarity.Uncommon],
    ],
  },

  {
    name: "Lance of Qingloong",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Jiyan, Rarity.Rare],
    ],
  },
  {
    name: "Closing Remark",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Carlotta, Rarity.Rare],
    ],
  },
  {
    name: "Chromatic Splendor",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Carlotta, Rarity.Rare],
    ],
  },
  {
    name: "Heaven's Reckoning",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Qingxiao, Rarity.Rare],
    ],
  },
  {
    name: "Dance With the Wolf: Climax",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lupa, Rarity.Rare],
    ],
  },
  {
    name: "Dance With the Wolf",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lupa, Rarity.Rare],
    ],
  },
  {
    name: "Nowhere to Run!",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lupa, Rarity.Rare],
    ],
    aliases: ["Nowhere to Run"],
  },
  {
    name: "Ashen Pursuit",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Galbrena, Rarity.Rare],
    ],
  },
  {
    name: "Learn My True Name",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Sigrika, Rarity.Rare],
    ],
  },
  {
    name: "Runic Outburst",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Sigrika, Rarity.Rare],
    ],
  },
  {
    name: "Foreclaiming: Blade Liberation",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillType.Liberation, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Hiyuki, Rarity.Rare],
    ],
    aliases: ["Blade Liberation"],
  },
  {
    name: "Bitterfrost: Foreclaimed Self",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Hiyuki, Rarity.Rare],
    ],
    aliases: ["Foreclaimed Self"],
  },
  {
    name: "Letting It Go",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lucilla, Rarity.Rare],
    ],
  },
  {
    name: "Spotlight",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lucilla, Rarity.Rare],
    ],
  },
  {
    name: "Visual Impact",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lynae, Rarity.Rare],
    ],
  },
  {
    name: "Scarlet Coda",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Phrolova, Rarity.Rare],
    ],
  },
  {
    name: "Absolution Litany",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Phoebe, Rarity.Rare],
    ],
  },
  {
    name: "Umbra: Lifetaker",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.RoverHavoc, Rarity.Rare],
    ],
    aliases: ["Lifetaker"],
  },
  {
    name: "Unbound Flow",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.RoverAero, Rarity.Rare],
    ],
  },
  {
    name: "Undying Sunlight: Plunge",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Augusta, Rarity.Rare],
    ],
  },
  {
    name: "Umbral Canopy: Engraved Heart",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Suoming, Rarity.Rare],
    ],
    aliases: ["Engraved Heart"],
  },
  {
    name: "Old Net Deep Dive: Override",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillType.Liberation, Rarity.Rare],
      [SkillTrait.EnhancedLiberation, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lucy, Rarity.Rare],
    ],
  },
  {
    name: "Netrunner: Override",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillType.Liberation, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lucy, Rarity.Rare],
    ],
  },
  {
    name: "Answering Form: Realm Protector",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Hsin, Rarity.Rare],
    ],
    aliases: ["Realm Protector"],
  },
  {
    name: "Illumining Form: Pillars Aligned",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Hsin, Rarity.Rare],
    ],
    aliases: ["Pillars Aligned"],
  },

  {
    name: "Illuminous Epiphany",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic, "with buff Incandescence"],
      [Resonator.Jinhsi, Rarity.Epic],
    ],
  },
  {
    name: "Thermal Field",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Encore, Rarity.Epic],
    ],
  },
  {
    name: "Cosmos: Frolicking",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Encore, Rarity.Epic],
    ],
    aliases: ["Frolicking"],
  },
  {
    name: "Attentive Heart",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Phoebe, Rarity.Epic],
    ],
  },
  {
    name: "Lingering Song",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Qingxiao, Rarity.Epic],
    ],
  },
  {
    name: "In This Very Moment",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Sigrika, Rarity.Epic],
    ],
  },
  {
    name: "Let's Hit the Road!",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Lynae, Rarity.Epic],
    ],
    aliases: ["Let's Hit the Road"],
  },
  {
    name: "Countermeasure Program",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Lucy, Rarity.Epic],
    ],
  },
  {
    name: "Spoofing Program: Cripple Movement",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Lucy, Rarity.Epic],
    ],
    aliases: ["Cripple Movement", "Spoofing Program"],
  },
  {
    name: "BOOM! Fireworks!",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Rebecca, Rarity.Epic],
    ],
    aliases: ["BOOM Fireworks", "Boom! Fireworks!"],
  },
  {
    name: "Lingering Scent",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Anna, Rarity.Epic],
    ],
  },
  {
    name: "Suite of Immortality",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Phrolova, Rarity.Epic],
    ],
  },
  {
    name: "Movement of Fate and Finality",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Phrolova, Rarity.Epic],
    ],
  },
  {
    name: "Answering Form: Manifold Unison",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Hsin, Rarity.Epic],
    ],
    aliases: ["Manifold Unison"],
  },
  {
    name: "Illumining Form: Stilling All Horizons",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Hsin, Rarity.Epic],
    ],
    aliases: ["Stilling All Horizons"],
  },
  {
    name: "Enhanced Arc Beyond the Edge",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Iuno, Rarity.Epic],
    ],
  },
  {
    name: "Crescent Divinity",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Jinhsi, Rarity.Epic],
    ],
  },

  {
    name: "Rising Fortune and Ebbing Evil",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Legendary],
      [Resonator.Jingran, Rarity.Legendary],
    ],
  },
  {
    name: "Answering Form: Realm Wanderer",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Legendary],
      [Resonator.Hsin, Rarity.Legendary],
    ],
    aliases: ["Realm Wanderer"],
  },
  {
    name: "Furled Canopy: Sealed Delusion",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Legendary],
      [Resonator.Suoming, Rarity.Legendary],
    ],
    aliases: ["Sealed Delusion"],
  },
  {
    name: "Shadowy Raid",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Legendary],
      [Resonator.Calcharo, Rarity.Legendary],
    ],
  },
  {
    name: "Special Chi Counter",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Legendary],
      [Resonator.Jianxin, Rarity.Legendary],
    ],
  },
  {
    name: "Chaoscleave",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Legendary],
      [Resonator.Danjin, Rarity.Legendary],
    ],
  },

  {
    name: "Frosty Marks",
    tags: [
      [Misc.Skill, Rarity.Wuwillion],
      [SkillTrait.BigHit, Rarity.Wuwillion],
      [Resonator.Lingyang, Rarity.Wuwillion],
    ],
  },
];
