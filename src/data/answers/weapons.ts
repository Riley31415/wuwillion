import type { Answer } from "../answer.js";
import { Kind, Rarity, Resonator, Stars, WeaponClass, WeaponType } from "../tags.js";

export const WEAPONS: Answer[] = [
  // released weapons (no beta) off encore.moe's weapon list, `by` their type
  {
    name: "Variation",
    tags: [[Kind.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Rectifier, Rarity.Common]],
  },
  {
    name: "Discord",
    tags: [[Kind.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Broadblade, Rarity.Common]],
  },
  {
    name: "Overture",
    tags: [[Kind.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Sword, Rarity.Common]],
  },
  {
    name: "Cadenza",
    tags: [[Kind.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Pistols, Rarity.Common]],
  },
  {
    name: "Marcato",
    tags: [[Kind.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Gauntlets, Rarity.Common]],
  },
  {
    name: "Helios Cleaver",
    tags: [[Kind.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Broadblade, Rarity.Common]],
  },
  {
    name: "Lunar Cutter",
    tags: [[Kind.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Sword, Rarity.Common]],
  },
  {
    name: "Commando of Conviction",
    tags: [[Kind.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Sword, Rarity.Common]],
  },
  {
    name: "Autumntrace",
    tags: [[Kind.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Broadblade, Rarity.Common],
      [WeaponClass.BattlePass, Rarity.Common]],
  },

  {
    name: "Augment",
    tags: [
      [Kind.Weapon, Rarity.Uncommon],
      [Stars.Four, Rarity.Common],
      [WeaponType.Rectifier, Rarity.Common], [WeaponClass.BattlePass, Rarity.Rare],
      [Kind.Passive, Rarity.Legendary, "Originite: Type V"],
    ],
  },
  {
    name: "Hollow Mirage",
    tags: [[Kind.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Common], [WeaponType.Gauntlets, Rarity.Common]],
  },
  {
    name: "Comet Flare",
    tags: [[Kind.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Common], [WeaponType.Rectifier, Rarity.Common]],
  },
  {
    name: "Novaburst",
    tags: [[Kind.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Common], [WeaponType.Pistols, Rarity.Common]],
  },
  {
    name: "Stonard",
    tags: [[Kind.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Common], [WeaponType.Gauntlets, Rarity.Common],
      [WeaponClass.BattlePass, Rarity.Common]],
  },
  {
    name: "Lumingloss",
    tags: [[Kind.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Common], [WeaponType.Sword, Rarity.Common],
      [WeaponClass.BattlePass, Rarity.Rare]],
  },
  {
    name: "Thunderbolt",
    tags: [[Kind.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Common], [WeaponType.Pistols, Rarity.Common],
      [WeaponClass.BattlePass, Rarity.Common]],
  },
  {
    name: "Sword#18",
    tags: [[Kind.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Uncommon], [WeaponType.Sword, Rarity.Common]],
  },
  {
    name: "Broadblade#41",
    tags: [[Kind.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Uncommon], [WeaponType.Broadblade, Rarity.Common]],
  },

  {
    name: "Rectifier#25",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Rectifier, Rarity.Rare]],
  },
  {
    name: "Pistols#26",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Pistols, Rarity.Rare]],
  },
  {
    name: "Gauntlets#21D",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Gauntlets, Rarity.Rare]],
  },
  {
    name: "Jinzhou Keeper",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Rectifier, Rarity.Rare]],
  },
  {
    name: "Amity Accord",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Gauntlets, Rarity.Rare]],
  },
  {
    name: "Undying Flame",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Pistols, Rarity.Rare]],
  },
  {
    name: "Waning Redshift",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Broadblade, Rarity.Rare]],
  },
  {
    name: "Endless Collapse",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Sword, Rarity.Rare]],
  },
  {
    name: "Relativistic Jet",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Pistols, Rarity.Rare]],
  },
  {
    name: "Celestial Spiral",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Gauntlets, Rarity.Rare]],
  },
  {
    name: "Fusion Accretion",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Rectifier, Rarity.Rare]],
  },

  {
    name: "Meditations on Mercy",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Four, Rarity.Epic], [WeaponType.Broadblade, Rarity.Epic]],
  },
  {
    name: "Fables of Wisdom",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Four, Rarity.Epic], [WeaponType.Sword, Rarity.Epic]],
  },
  {
    name: "Romance in Farewell",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Four, Rarity.Epic], [WeaponType.Pistols, Rarity.Wuwillion]],
  },
  {
    name: "Legend of Drunken Hero",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Four, Rarity.Epic], [WeaponType.Gauntlets, Rarity.Epic]],
  },
  {
    name: "Waltz in Masquerade",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Four, Rarity.Epic], [WeaponType.Rectifier, Rarity.Epic]],
  },
  {
    name: "Call of the Abyss",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Four, Rarity.Epic], [WeaponType.Rectifier, Rarity.Wuwillion]],
  },

  {
    name: "Aureate Zenith",
    tags: [[Kind.Weapon, Rarity.Legendary], [Stars.Four, Rarity.Legendary], [WeaponType.Broadblade, Rarity.Legendary],
      [WeaponClass.BattlePass, Rarity.Epic]],
  },
  {
    name: "Feather Edge",
    tags: [[Kind.Weapon, Rarity.Legendary], [Stars.Four, Rarity.Legendary], [WeaponType.Sword, Rarity.Legendary],
      [WeaponClass.BattlePass, Rarity.Legendary]],
  },
  {
    name: "Solar Flame",
    tags: [[Kind.Weapon, Rarity.Legendary], [Stars.Four, Rarity.Legendary], [WeaponType.Pistols, Rarity.Legendary],
      [WeaponClass.BattlePass, Rarity.Legendary]],
  },
  {
    name: "Aether Strike",
    tags: [[Kind.Weapon, Rarity.Legendary], [Stars.Four, Rarity.Legendary], [WeaponType.Gauntlets, Rarity.Legendary],
      [WeaponClass.BattlePass, Rarity.Legendary]],
  },
  {
    name: "Radiant Dawn",
    tags: [[Kind.Weapon, Rarity.Legendary], [Stars.Four, Rarity.Legendary], [WeaponType.Rectifier, Rarity.Legendary],
      [WeaponClass.BattlePass, Rarity.Legendary]],
  },
  {
    name: "Somnoire Anchor",
    tags: [[Kind.Weapon, Rarity.Legendary], [Stars.Four, Rarity.Legendary], [WeaponType.Sword, Rarity.Wuwillion]],
  },
  {
    name: "Ocean's Gift",
    tags: [[Kind.Weapon, Rarity.Legendary], [Stars.Four, Rarity.Legendary], [WeaponType.Rectifier, Rarity.Legendary]],
  },

  {
    name: "Dauntless Evernight",
    tags: [[Kind.Weapon, Rarity.Wuwillion], [Stars.Four, Rarity.Wuwillion], [WeaponType.Broadblade, Rarity.Legendary]],
  },

  // the limited banner signatures, and Aero Rover's; the One in a Wuwillion is Rover's, forgotten as a signature
  {
    name: "Stringmaster",
    tags: [
      [Kind.Weapon, Rarity.Common],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Yinlin, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Rectifier, Rarity.Common],
    ],
  },
  {
    name: "Verdant Summit",
    tags: [
      [Kind.Weapon, Rarity.Common],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Jiyan, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Broadblade, Rarity.Common],
    ],
  },
  {
    name: "Ages of Harvest",
    tags: [
      [Kind.Weapon, Rarity.Common],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Jinhsi, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Broadblade, Rarity.Common],
    ],
  },
  {
    name: "Stellar Symphony",
    tags: [
      [Kind.Weapon, Rarity.Common],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Shorekeeper, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Rectifier, Rarity.Common],
    ],
  },
  {
    name: "Red Spring",
    tags: [
      [Kind.Weapon, Rarity.Common],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Camellya, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Sword, Rarity.Common],
    ],
  },
  {
    name: "Blazing Brilliance",
    tags: [
      [Kind.Weapon, Rarity.Common],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Changli, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Sword, Rarity.Common],
    ],
  },

  {
    name: "The Last Dance",
    tags: [
      [Kind.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Carlotta, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Pistols, Rarity.Common],
    ],
  },
  {
    name: "Rime-Draped Sprouts",
    tags: [
      [Kind.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Zhezhi, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Rectifier, Rarity.Rare],
    ],
  },
  {
    name: "Verity's Handle",
    tags: [
      [Kind.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Uncommon],
      [Resonator.XiangliYao, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Gauntlets, Rarity.Rare],
    ],
  },
  {
    name: "Lethean Elegy",
    tags: [
      [Kind.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Phrolova, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Rectifier, Rarity.Common],
    ],
  },
  {
    name: "Defier's Thorn",
    tags: [
      [Kind.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Cartethyia, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Sword, Rarity.Common],
    ],
  },
  {
    name: "Thunderflare Dominion",
    tags: [
      [Kind.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Augusta, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Broadblade, Rarity.Common],
    ],
  },
  {
    name: "Moongazer's Sigil",
    tags: [
      [Kind.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Iuno, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Gauntlets, Rarity.Common],
    ],
  },
  {
    name: "Luminous Hymn",
    tags: [
      [Kind.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Phoebe, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Rectifier, Rarity.Common],
    ],
  },
  {
    name: "Whispers of Sirens",
    tags: [
      [Kind.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Cantarella, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Rectifier, Rarity.Common],
    ],
  },
  {
    name: "Blazing Justice",
    tags: [
      [Kind.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Zani, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Gauntlets, Rarity.Common],
    ],
  },
  {
    name: "Tragicomedy",
    tags: [
      [Kind.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Roccia, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Gauntlets, Rarity.Common],
    ],
  },

  {
    name: "Unflickering Valor",
    tags: [
      [Kind.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Brant, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Sword, Rarity.Rare],
    ],
  },
  {
    name: "Woodland Aria",
    tags: [
      [Kind.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Ciaccona, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Pistols, Rarity.Rare],
    ],
  },
  {
    name: "Wildfire Mark",
    tags: [
      [Kind.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Lupa, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Broadblade, Rarity.Rare],
    ],
  },
  {
    name: "Kumokiri",
    tags: [
      [Kind.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Chisa, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Broadblade, Rarity.Rare],
    ],
  },
  {
    name: "Lux & Umbra",
    tags: [
      [Kind.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Galbrena, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Pistols, Rarity.Rare],
    ],
  },
  {
    name: "Everbright Polestar",
    tags: [
      [Kind.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Aemeath, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Sword, Rarity.Rare],
    ],
  },
  {
    name: "Emerald Sentence",
    tags: [
      [Kind.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Qiuyuan, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Sword, Rarity.Rare],
    ],
  },
  {
    name: "Spectrum Blaster",
    tags: [
      [Kind.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Lynae, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Pistols, Rarity.Rare],
    ],
  },
  {
    name: "Daybreaker's Spine",
    tags: [
      [Kind.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.LuukHerssen, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Gauntlets, Rarity.Rare],
    ],
  },
  {
    name: "Starfield Calibrator",
    tags: [
      [Kind.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Mornye, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Broadblade, Rarity.Rare],
    ],
  },
  {
    name: "Skull Thrasher",
    tags: [
      [Kind.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Rebecca, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Pistols, Rarity.Rare],
    ],
  },

  {
    name: "Frostburn",
    tags: [
      [Kind.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Hiyuki, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Sword, Rarity.Epic],
    ],
  },
  {
    name: "Azure Oath",
    tags: [
      [Kind.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.YangyangXuanling, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Sword, Rarity.Epic],
    ],
  },
  {
    name: "Forged Dwarf Star",
    tags: [
      [Kind.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Denia, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Rectifier, Rarity.Epic],
    ],
  },
  {
    name: "Spectral Trigger",
    tags: [
      [Kind.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Lucy, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Pistols, Rarity.Epic],
    ],
  },
  {
    name: "Thousandfold Deliverance",
    tags: [
      [Kind.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Jingran, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Broadblade, Rarity.Epic],
    ],
  },
  {
    name: "Glint of Clouds",
    tags: [
      [Kind.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Qingxiao, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Sword, Rarity.Epic],
    ],
  },
  {
    name: "Freeze Frame",
    tags: [
      [Kind.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Lucilla, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Rectifier, Rarity.Epic],
    ],
  },
  {
    name: "Solsworn Ciphers",
    tags: [
      [Kind.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Sigrika, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Gauntlets, Rarity.Epic],
    ],
  },
  {
    name: "Firstlight's Herald",
    tags: [
      [Kind.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Suisui, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Rectifier, Rarity.Epic],
    ],
  },
  {
    name: "Blooming Jadehaven",
    tags: [
      [Kind.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Hsin, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Rectifier, Rarity.Epic],
    ],
  },
  {
    name: "Unspoken Rue",
    tags: [
      [Kind.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Suoming, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Sword, Rarity.Epic],
    ],
  },

  {
    name: "Lullaby",
    tags: [
      [Kind.Weapon, Rarity.Legendary],
      [WeaponClass.Signature, Rarity.Legendary],
      [Resonator.Lily, Rarity.Legendary],
      [Stars.Five, Rarity.Legendary],
      [WeaponType.Pistols, Rarity.Legendary],
    ],
  },

  {
    name: "Bloodpact's Pledge",
    tags: [
      [Kind.Weapon, Rarity.Wuwillion],
      [WeaponClass.Signature, Rarity.Wuwillion],
      [Resonator.RoverAero, Rarity.Wuwillion],
      [Stars.Five, Rarity.Wuwillion],
      [WeaponType.Sword, Rarity.Legendary],
    ],
  },

  // the launch standard five, one of which every player picked, and the 3.0 Synth standard five: asked only by type
  {
    name: "Lustrous Razor",
    tags: [
      [Kind.Weapon, Rarity.Common],
      [WeaponClass.Standard, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Broadblade, Rarity.Common],
    ],
  },
  {
    name: "Emerald of Genesis",
    tags: [
      [Kind.Weapon, Rarity.Common],
      [WeaponClass.Standard, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Sword, Rarity.Common],
    ],
    aliases: ["EOG"],
  },
  {
    name: "Static Mist",
    tags: [
      [Kind.Weapon, Rarity.Common],
      [WeaponClass.Standard, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Pistols, Rarity.Common],
    ],
  },
  {
    name: "Abyss Surges",
    tags: [
      [Kind.Weapon, Rarity.Common],
      [WeaponClass.Standard, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Gauntlets, Rarity.Common],
    ],
  },
  {
    name: "Cosmic Ripples",
    tags: [
      [Kind.Weapon, Rarity.Common],
      [WeaponClass.Standard, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Rectifier, Rarity.Common],
    ],
  },

  {
    name: "Phasic Homogenizer",
    tags: [
      [Kind.Weapon, Rarity.Uncommon],
      [WeaponClass.Standard, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Pistols, Rarity.Rare],
    ],
  },

  {
    name: "Radiance Cleaver",
    tags: [
      [Kind.Weapon, Rarity.Legendary],
      [WeaponClass.Standard, Rarity.Legendary],
      [Stars.Five, Rarity.Legendary],
      [WeaponType.Broadblade, Rarity.Legendary],
    ],
  },
  {
    name: "Laser Shearer",
    tags: [
      [Kind.Weapon, Rarity.Legendary],
      [WeaponClass.Standard, Rarity.Legendary],
      [Stars.Five, Rarity.Legendary],
      [WeaponType.Sword, Rarity.Legendary],
    ],
  },
  {
    name: "Pulsation Bracer",
    tags: [
      [Kind.Weapon, Rarity.Legendary],
      [WeaponClass.Standard, Rarity.Legendary],
      [Stars.Five, Rarity.Legendary],
      [WeaponType.Gauntlets, Rarity.Legendary],
    ],
  },
  {
    name: "Boson Astrolabe",
    tags: [
      [Kind.Weapon, Rarity.Legendary],
      [WeaponClass.Standard, Rarity.Legendary],
      [Stars.Five, Rarity.Legendary],
      [WeaponType.Rectifier, Rarity.Legendary],
    ],
  },

  // the 1-3★ weapons (encore.moe), asked only by type: the gacha's 3★ filler, the 2★ Tyro ones no one keeps,
  // and the 1★ Training one every new resonator arrives holding
  {
    name: "Broadblade of Night",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Broadblade, Rarity.Epic]],
  },
  {
    name: "Broadblade of Voyager",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Broadblade, Rarity.Epic]],
  },
  {
    name: "Guardian Broadblade",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Broadblade, Rarity.Epic]],
  },

  {
    name: "Tyro Broadblade",
    tags: [[Kind.Weapon, Rarity.Legendary], [Stars.Two, Rarity.Legendary], [WeaponType.Broadblade, Rarity.Legendary]],
  },

  {
    name: "Training Broadblade",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.One, Rarity.Rare], [WeaponType.Broadblade, Rarity.Uncommon]],
  },

  {
    name: "Sword of Night",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Sword, Rarity.Epic]],
  },
  {
    name: "Sword of Voyager",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Sword, Rarity.Epic]],
  },
  {
    name: "Guardian Sword",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Sword, Rarity.Epic]],
  },

  {
    name: "Tyro Sword",
    tags: [[Kind.Weapon, Rarity.Legendary], [Stars.Two, Rarity.Legendary], [WeaponType.Sword, Rarity.Legendary]],
  },

  {
    name: "Training Sword",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.One, Rarity.Rare], [WeaponType.Sword, Rarity.Uncommon]],
  },

  {
    name: "Pistols of Night",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Pistols, Rarity.Epic]],
  },
  {
    name: "Pistols of Voyager",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Pistols, Rarity.Epic]],
  },
  {
    name: "Guardian Pistols",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Pistols, Rarity.Epic]],
  },

  {
    name: "Tyro Pistols",
    tags: [[Kind.Weapon, Rarity.Legendary], [Stars.Two, Rarity.Legendary], [WeaponType.Pistols, Rarity.Legendary]],
  },

  {
    name: "Training Pistols",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.One, Rarity.Rare], [WeaponType.Pistols, Rarity.Uncommon]],
  },

  {
    name: "Gauntlets of Night",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Gauntlets, Rarity.Epic]],
  },
  {
    name: "Gauntlets of Voyager",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Gauntlets, Rarity.Epic]],
  },
  {
    name: "Guardian Gauntlets",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Gauntlets, Rarity.Epic]],
  },

  {
    name: "Tyro Gauntlets",
    tags: [[Kind.Weapon, Rarity.Legendary], [Stars.Two, Rarity.Legendary], [WeaponType.Gauntlets, Rarity.Legendary]],
  },

  {
    name: "Training Gauntlets",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.One, Rarity.Rare], [WeaponType.Gauntlets, Rarity.Uncommon]],
  },

  {
    name: "Rectifier of Night",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Rectifier, Rarity.Epic]],
  },
  {
    name: "Rectifier of Voyager",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Rectifier, Rarity.Epic]],
  },
  {
    name: "Guardian Rectifier",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Rectifier, Rarity.Epic]],
  },

  {
    name: "Tyro Rectifier",
    tags: [[Kind.Weapon, Rarity.Legendary], [Stars.Two, Rarity.Legendary], [WeaponType.Rectifier, Rarity.Legendary]],
  },

  {
    name: "Training Rectifier",
    tags: [[Kind.Weapon, Rarity.Rare], [Stars.One, Rarity.Rare], [WeaponType.Rectifier, Rarity.Uncommon]],
  },

  {
    name: "Originite: Type I",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Broadblade, Rarity.Epic]],
  },
  {
    name: "Originite: Type II",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Sword, Rarity.Epic]],
  },
  {
    name: "Originite: Type III",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Pistols, Rarity.Epic]],
  },
  {
    name: "Originite: Type IV",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Gauntlets, Rarity.Wuwillion]],
  },
  {
    name: "Originite: Type V",
    tags: [[Kind.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Rectifier, Rarity.Epic]],
  },

  {
    name: "Beguiling Melody",
    tags: [[Kind.Weapon, Rarity.Legendary], [Stars.Three, Rarity.Legendary], [WeaponType.Broadblade, Rarity.Wuwillion]],
  },
];
