import type { Answer } from "../answer.js";
import { Kind, Rarity, Resonator, SkillTrait, SkillType } from "../tags.js";

export const MULTIPLIERS: Answer[] = [
  // attacks of at least 500% DMG Multiplier at skill Lv 10, every hit of one press summed (phrololab's kits), the
  // sub-move that carries it as the answer; a kit's own multiplier buffs count, Sequence nodes and teammates don't
  {
    name: "Ephemeral",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Camellya, Rarity.Common],
    ],
  },
  {
    name: "Fatal Finale",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Carlotta, Rarity.Common],
    ],
  },
  {
    name: "Emerald Storm: Finale",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.EnhancedLiberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Jiyan, Rarity.Common],
    ],
  },
  {
    name: "Death Messenger",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Calcharo, Rarity.Common],
    ],
  },
  {
    name: "Imminent Oblivion",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Carlotta, Rarity.Common],
    ],
  },

  {
    name: "Perception Drain",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Cantarella, Rarity.Uncommon],
    ],
  },
  {
    name: "The Last Stand",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Zani, Rarity.Uncommon],
    ],
  },
  {
    name: "Sublime is the Sun",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Augusta, Rarity.Uncommon],
    ],
  },
  {
    name: "Sword of Eternal Oath",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Augusta, Rarity.Uncommon],
    ],
  },
  {
    name: "Quadruple Downbeat",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Ciaccona, Rarity.Uncommon],
    ],
  },
  {
    name: "Heavenfall Edict: Finale",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Aemeath, Rarity.Uncommon],
    ],
  },
  {
    name: "Heavenfall Edict: Overdrive",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Aemeath, Rarity.Uncommon],
    ],
  },
  {
    name: "Returned from Ashes",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Brant, Rarity.Uncommon],
    ],
  },
  {
    name: "Cosmos Rupture",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Encore, Rarity.Uncommon],
    ],
  },
  {
    name: "Flaming Sacrifice",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Changli, Rarity.Uncommon],
    ],
  },
  {
    name: "Law of Reigns",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.XiangliYao, Rarity.Uncommon],
    ],
  },
  {
    name: "Overshock",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.RoverElectro, Rarity.Uncommon],
    ],
  },
  {
    name: "Pillars Across Heaven",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
      [Resonator.Hsin, Rarity.Uncommon],
    ],
  },

  {
    name: "Lance of Qingloong",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Jiyan, Rarity.Rare],
    ],
  },
  {
    name: "Closing Remark",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Carlotta, Rarity.Rare],
    ],
  },
  {
    name: "Chromatic Splendor",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Carlotta, Rarity.Rare],
    ],
  },
  {
    name: "Heaven's Reckoning",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Qingxiao, Rarity.Rare],
    ],
  },
  {
    name: "Dance With the Wolf: Climax",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lupa, Rarity.Rare],
    ],
  },
  {
    name: "Dance With the Wolf",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lupa, Rarity.Rare],
    ],
  },
  {
    name: "Nowhere to Run!",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lupa, Rarity.Rare],
    ],
    aliases: ["Nowhere to Run"],
  },
  {
    name: "Ashen Pursuit",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Galbrena, Rarity.Rare],
    ],
  },
  {
    name: "Learn My True Name",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Sigrika, Rarity.Rare],
    ],
  },
  {
    name: "Runic Outburst",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Sigrika, Rarity.Rare],
    ],
  },
  {
    name: "Foreclaiming: Blade Liberation",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillType.Liberation, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Hiyuki, Rarity.Rare],
    ],
    aliases: ["Blade Liberation"],
  },
  {
    name: "Bitterfrost: Foreclaimed Self",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Hiyuki, Rarity.Rare],
    ],
    aliases: ["Foreclaimed Self"],
  },
  {
    name: "Letting It Go",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lucilla, Rarity.Rare],
    ],
  },
  {
    name: "Spotlight",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lucilla, Rarity.Rare],
    ],
  },
  {
    name: "Visual Impact",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lynae, Rarity.Rare],
    ],
  },
  {
    name: "Scarlet Coda",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Phrolova, Rarity.Rare],
    ],
  },
  {
    name: "Absolution Litany",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Phoebe, Rarity.Rare],
    ],
  },
  {
    name: "Umbra: Lifetaker",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.RoverHavoc, Rarity.Rare],
    ],
    aliases: ["Lifetaker"],
  },
  {
    name: "Unbound Flow",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.RoverAero, Rarity.Rare],
    ],
  },
  {
    name: "Undying Sunlight: Plunge",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Augusta, Rarity.Rare],
    ],
  },
  {
    name: "Umbral Canopy: Engraved Heart",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Suoming, Rarity.Rare],
    ],
    aliases: ["Engraved Heart"],
  },
  {
    name: "Old Net Deep Dive: Override",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillType.Liberation, Rarity.Rare],
      [SkillTrait.EnhancedLiberation, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lucy, Rarity.Rare],
    ],
  },
  {
    name: "Netrunner: Override",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillType.Liberation, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Lucy, Rarity.Rare],
    ],
  },
  {
    name: "Answering Form: Realm Protector",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Hsin, Rarity.Rare],
    ],
    aliases: ["Realm Protector"],
  },
  {
    name: "Illumining Form: Pillars Aligned",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
      [Resonator.Hsin, Rarity.Rare],
    ],
    aliases: ["Pillars Aligned"],
  },

  {
    name: "Illuminous Epiphany",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic, "with buff Incandescence"],
      [Resonator.Jinhsi, Rarity.Epic],
    ],
  },
  {
    name: "Thermal Field",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Encore, Rarity.Epic],
    ],
  },
  {
    name: "Cosmos: Frolicking",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Encore, Rarity.Epic],
    ],
    aliases: ["Frolicking"],
  },
  {
    name: "Attentive Heart",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Phoebe, Rarity.Epic],
    ],
  },
  {
    name: "Lingering Song",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Qingxiao, Rarity.Epic],
    ],
  },
  {
    name: "In This Very Moment",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Sigrika, Rarity.Epic],
    ],
  },
  {
    name: "Let's Hit the Road!",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Lynae, Rarity.Epic],
    ],
    aliases: ["Let's Hit the Road"],
  },
  {
    name: "Countermeasure Program",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Lucy, Rarity.Epic],
    ],
  },
  {
    name: "Spoofing Program: Cripple Movement",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Lucy, Rarity.Epic],
    ],
    aliases: ["Cripple Movement", "Spoofing Program"],
  },
  {
    name: "BOOM! Fireworks!",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Rebecca, Rarity.Epic],
    ],
    aliases: ["BOOM Fireworks", "Boom! Fireworks!"],
  },
  {
    name: "Lingering Scent",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Anna, Rarity.Epic],
    ],
  },
  {
    name: "Suite of Immortality",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Phrolova, Rarity.Epic],
    ],
  },
  {
    name: "Movement of Fate and Finality",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Phrolova, Rarity.Epic],
    ],
  },
  {
    name: "Answering Form: Manifold Unison",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Hsin, Rarity.Epic],
    ],
    aliases: ["Manifold Unison"],
  },
  {
    name: "Illumining Form: Stilling All Horizons",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Hsin, Rarity.Epic],
    ],
    aliases: ["Stilling All Horizons"],
  },
  {
    name: "Enhanced Arc Beyond the Edge",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Iuno, Rarity.Epic],
    ],
  },
  {
    name: "Crescent Divinity",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Epic],
      [Resonator.Jinhsi, Rarity.Epic],
    ],
  },

  {
    name: "Rising Fortune and Ebbing Evil",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Legendary],
      [Resonator.Jingran, Rarity.Legendary],
    ],
  },
  {
    name: "Answering Form: Realm Wanderer",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Legendary],
      [Resonator.Hsin, Rarity.Legendary],
    ],
    aliases: ["Realm Wanderer"],
  },
  {
    name: "Furled Canopy: Sealed Delusion",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Legendary],
      [Resonator.Suoming, Rarity.Legendary],
    ],
    aliases: ["Sealed Delusion"],
  },
  {
    name: "Shadowy Raid",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Legendary],
      [Resonator.Calcharo, Rarity.Legendary],
    ],
  },
  {
    name: "Special Chi Counter",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Legendary],
      [Resonator.Jianxin, Rarity.Legendary],
    ],
  },
  {
    name: "Chaoscleave",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Legendary],
      [Resonator.Danjin, Rarity.Legendary],
    ],
  },

  {
    name: "Frosty Marks",
    tags: [
      [Kind.Skill, Rarity.Wuwillion],
      [SkillTrait.BigHit, Rarity.Wuwillion],
      [Resonator.Lingyang, Rarity.Wuwillion],
    ],
  },
];
