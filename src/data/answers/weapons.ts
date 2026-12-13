import type { Answer } from "../answer.js";
import { Misc, Rarity, Resonator, Stars, WeaponClass, WeaponType } from "../tags.js";

export const WEAPONS: Answer[] = [
  // released weapons (no beta) off encore.moe's weapon list, `by` their type
  {
    name: "Variation",
    tags: [[Misc.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Rectifier, Rarity.Common]],
  },
  {
    name: "Discord",
    tags: [[Misc.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Broadblade, Rarity.Common]],
  },
  {
    name: "Overture",
    tags: [[Misc.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Sword, Rarity.Common]],
  },
  {
    name: "Cadenza",
    tags: [[Misc.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Pistols, Rarity.Common]],
  },
  {
    name: "Marcato",
    tags: [[Misc.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Gauntlets, Rarity.Common]],
  },
  {
    name: "Helios Cleaver",
    tags: [[Misc.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Broadblade, Rarity.Common]],
  },
  {
    name: "Lunar Cutter",
    tags: [[Misc.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Sword, Rarity.Common]],
  },
  {
    name: "Commando of Conviction",
    tags: [[Misc.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Sword, Rarity.Common]],
  },
  {
    name: "Autumntrace",
    tags: [[Misc.Weapon, Rarity.Common], [Stars.Four, Rarity.Common], [WeaponType.Broadblade, Rarity.Common],
      [WeaponClass.BattlePass, Rarity.Common]],
  },

  {
    name: "Augment",
    tags: [
      [Misc.Weapon, Rarity.Uncommon],
      [Stars.Four, Rarity.Common],
      [WeaponType.Rectifier, Rarity.Common], [WeaponClass.BattlePass, Rarity.Rare],
      [Misc.Passive, Rarity.Legendary, "Originite: Type V"],
    ],
  },
  {
    name: "Hollow Mirage",
    tags: [[Misc.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Common], [WeaponType.Gauntlets, Rarity.Common]],
  },
  {
    name: "Comet Flare",
    tags: [[Misc.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Common], [WeaponType.Rectifier, Rarity.Common]],
  },
  {
    name: "Novaburst",
    tags: [[Misc.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Common], [WeaponType.Pistols, Rarity.Common]],
  },
  {
    name: "Stonard",
    tags: [[Misc.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Common], [WeaponType.Gauntlets, Rarity.Common],
      [WeaponClass.BattlePass, Rarity.Common]],
  },
  {
    name: "Lumingloss",
    tags: [[Misc.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Common], [WeaponType.Sword, Rarity.Common],
      [WeaponClass.BattlePass, Rarity.Rare]],
  },
  {
    name: "Thunderbolt",
    tags: [[Misc.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Common], [WeaponType.Pistols, Rarity.Common],
      [WeaponClass.BattlePass, Rarity.Common]],
  },
  {
    name: "Sword#18",
    tags: [[Misc.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Uncommon], [WeaponType.Sword, Rarity.Common]],
  },
  {
    name: "Broadblade#41",
    tags: [[Misc.Weapon, Rarity.Uncommon], [Stars.Four, Rarity.Uncommon], [WeaponType.Broadblade, Rarity.Common]],
  },

  {
    name: "Rectifier#25",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Rectifier, Rarity.Rare]],
  },
  {
    name: "Pistols#26",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Pistols, Rarity.Rare]],
  },
  {
    name: "Gauntlets#21D",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Gauntlets, Rarity.Rare]],
  },
  {
    name: "Jinzhou Keeper",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Rectifier, Rarity.Rare]],
  },
  {
    name: "Amity Accord",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Gauntlets, Rarity.Rare]],
  },
  {
    name: "Undying Flame",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Pistols, Rarity.Rare]],
  },
  {
    name: "Waning Redshift",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Broadblade, Rarity.Rare]],
  },
  {
    name: "Endless Collapse",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Sword, Rarity.Rare]],
  },
  {
    name: "Relativistic Jet",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Pistols, Rarity.Rare]],
  },
  {
    name: "Celestial Spiral",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Gauntlets, Rarity.Rare]],
  },
  {
    name: "Fusion Accretion",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.Four, Rarity.Rare], [WeaponType.Rectifier, Rarity.Rare]],
  },

  {
    name: "Meditations on Mercy",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Four, Rarity.Epic], [WeaponType.Broadblade, Rarity.Epic]],
  },
  {
    name: "Fables of Wisdom",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Four, Rarity.Epic], [WeaponType.Sword, Rarity.Epic]],
  },
  {
    name: "Romance in Farewell",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Four, Rarity.Epic], [WeaponType.Pistols, Rarity.Wuwillion]],
  },
  {
    name: "Legend of Drunken Hero",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Four, Rarity.Epic], [WeaponType.Gauntlets, Rarity.Epic]],
  },
  {
    name: "Waltz in Masquerade",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Four, Rarity.Epic], [WeaponType.Rectifier, Rarity.Epic]],
  },
  {
    name: "Call of the Abyss",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Four, Rarity.Epic], [WeaponType.Rectifier, Rarity.Wuwillion]],
  },

  {
    name: "Aureate Zenith",
    tags: [[Misc.Weapon, Rarity.Legendary], [Stars.Four, Rarity.Legendary], [WeaponType.Broadblade, Rarity.Legendary],
      [WeaponClass.BattlePass, Rarity.Epic]],
  },
  {
    name: "Feather Edge",
    tags: [[Misc.Weapon, Rarity.Legendary], [Stars.Four, Rarity.Legendary], [WeaponType.Sword, Rarity.Legendary],
      [WeaponClass.BattlePass, Rarity.Legendary]],
  },
  {
    name: "Solar Flame",
    tags: [[Misc.Weapon, Rarity.Legendary], [Stars.Four, Rarity.Legendary], [WeaponType.Pistols, Rarity.Legendary],
      [WeaponClass.BattlePass, Rarity.Legendary]],
  },
  {
    name: "Aether Strike",
    tags: [[Misc.Weapon, Rarity.Legendary], [Stars.Four, Rarity.Legendary], [WeaponType.Gauntlets, Rarity.Legendary],
      [WeaponClass.BattlePass, Rarity.Legendary]],
  },
  {
    name: "Radiant Dawn",
    tags: [[Misc.Weapon, Rarity.Legendary], [Stars.Four, Rarity.Legendary], [WeaponType.Rectifier, Rarity.Legendary],
      [WeaponClass.BattlePass, Rarity.Legendary]],
  },
  {
    name: "Somnoire Anchor",
    tags: [[Misc.Weapon, Rarity.Legendary], [Stars.Four, Rarity.Legendary], [WeaponType.Sword, Rarity.Wuwillion]],
  },
  {
    name: "Ocean's Gift",
    tags: [[Misc.Weapon, Rarity.Legendary], [Stars.Four, Rarity.Legendary], [WeaponType.Rectifier, Rarity.Legendary]],
  },

  {
    name: "Dauntless Evernight",
    tags: [[Misc.Weapon, Rarity.Wuwillion], [Stars.Four, Rarity.Wuwillion], [WeaponType.Broadblade, Rarity.Legendary]],
  },

  // the limited banner signatures, and Aero Rover's; the One in a Wuwillion is Rover's, forgotten as a signature
  {
    name: "Stringmaster",
    tags: [
      [Misc.Weapon, Rarity.Common],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Yinlin, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Rectifier, Rarity.Common],
    ],
  },
  {
    name: "Verdant Summit",
    tags: [
      [Misc.Weapon, Rarity.Common],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Jiyan, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Broadblade, Rarity.Common],
    ],
  },
  {
    name: "Ages of Harvest",
    tags: [
      [Misc.Weapon, Rarity.Common],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Jinhsi, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Broadblade, Rarity.Common],
    ],
  },
  {
    name: "Stellar Symphony",
    tags: [
      [Misc.Weapon, Rarity.Common],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Shorekeeper, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Rectifier, Rarity.Common],
    ],
  },
  {
    name: "Red Spring",
    tags: [
      [Misc.Weapon, Rarity.Common],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Camellya, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Sword, Rarity.Common],
    ],
  },
  {
    name: "Blazing Brilliance",
    tags: [
      [Misc.Weapon, Rarity.Common],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Changli, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Sword, Rarity.Common],
    ],
  },

  {
    name: "The Last Dance",
    tags: [
      [Misc.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Carlotta, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Pistols, Rarity.Common],
    ],
  },
  {
    name: "Rime-Draped Sprouts",
    tags: [
      [Misc.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Zhezhi, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Rectifier, Rarity.Rare],
    ],
  },
  {
    name: "Verity's Handle",
    tags: [
      [Misc.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Uncommon],
      [Resonator.XiangliYao, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Gauntlets, Rarity.Rare],
    ],
  },
  {
    name: "Lethean Elegy",
    tags: [
      [Misc.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Phrolova, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Rectifier, Rarity.Common],
    ],
  },
  {
    name: "Defier's Thorn",
    tags: [
      [Misc.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Cartethyia, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Sword, Rarity.Common],
    ],
  },
  {
    name: "Thunderflare Dominion",
    tags: [
      [Misc.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Augusta, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Broadblade, Rarity.Common],
    ],
  },
  {
    name: "Moongazer's Sigil",
    tags: [
      [Misc.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Iuno, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Gauntlets, Rarity.Common],
    ],
  },
  {
    name: "Luminous Hymn",
    tags: [
      [Misc.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Phoebe, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Rectifier, Rarity.Common],
    ],
  },
  {
    name: "Whispers of Sirens",
    tags: [
      [Misc.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Cantarella, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Rectifier, Rarity.Common],
    ],
  },
  {
    name: "Blazing Justice",
    tags: [
      [Misc.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Zani, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Gauntlets, Rarity.Common],
    ],
  },
  {
    name: "Tragicomedy",
    tags: [
      [Misc.Weapon, Rarity.Uncommon],
      [WeaponClass.Signature, Rarity.Common],
      [Resonator.Roccia, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Gauntlets, Rarity.Common],
    ],
  },

  {
    name: "Unflickering Valor",
    tags: [
      [Misc.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Brant, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Sword, Rarity.Rare],
    ],
  },
  {
    name: "Woodland Aria",
    tags: [
      [Misc.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Ciaccona, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Pistols, Rarity.Rare],
    ],
  },
  {
    name: "Wildfire Mark",
    tags: [
      [Misc.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Lupa, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Broadblade, Rarity.Rare],
    ],
  },
  {
    name: "Kumokiri",
    tags: [
      [Misc.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Chisa, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Broadblade, Rarity.Rare],
    ],
  },
  {
    name: "Lux & Umbra",
    tags: [
      [Misc.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Galbrena, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Pistols, Rarity.Rare],
    ],
  },
  {
    name: "Everbright Polestar",
    tags: [
      [Misc.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Aemeath, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Sword, Rarity.Rare],
    ],
  },
  {
    name: "Emerald Sentence",
    tags: [
      [Misc.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Qiuyuan, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Sword, Rarity.Rare],
    ],
  },
  {
    name: "Spectrum Blaster",
    tags: [
      [Misc.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Lynae, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Pistols, Rarity.Rare],
    ],
  },
  {
    name: "Daybreaker's Spine",
    tags: [
      [Misc.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.LuukHerssen, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Gauntlets, Rarity.Rare],
    ],
  },
  {
    name: "Starfield Calibrator",
    tags: [
      [Misc.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Mornye, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Broadblade, Rarity.Rare],
    ],
  },
  {
    name: "Skull Thrasher",
    tags: [
      [Misc.Weapon, Rarity.Rare],
      [WeaponClass.Signature, Rarity.Rare],
      [Resonator.Rebecca, Rarity.Rare],
      [Stars.Five, Rarity.Rare],
      [WeaponType.Pistols, Rarity.Rare],
    ],
  },

  {
    name: "Frostburn",
    tags: [
      [Misc.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Hiyuki, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Sword, Rarity.Epic],
    ],
  },
  {
    name: "Azure Oath",
    tags: [
      [Misc.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.YangyangXuanling, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Sword, Rarity.Epic],
    ],
  },
  {
    name: "Forged Dwarf Star",
    tags: [
      [Misc.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Denia, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Rectifier, Rarity.Epic],
    ],
  },
  {
    name: "Spectral Trigger",
    tags: [
      [Misc.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Lucy, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Pistols, Rarity.Epic],
    ],
  },
  {
    name: "Thousandfold Deliverance",
    tags: [
      [Misc.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Jingran, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Broadblade, Rarity.Epic],
    ],
  },
  {
    name: "Glint of Clouds",
    tags: [
      [Misc.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Qingxiao, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Sword, Rarity.Epic],
    ],
  },
  {
    name: "Freeze Frame",
    tags: [
      [Misc.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Lucilla, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Rectifier, Rarity.Epic],
    ],
  },
  {
    name: "Solsworn Ciphers",
    tags: [
      [Misc.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Sigrika, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Gauntlets, Rarity.Epic],
    ],
  },
  {
    name: "Firstlight's Herald",
    tags: [
      [Misc.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Suisui, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Rectifier, Rarity.Epic],
    ],
  },
  {
    name: "Blooming Jadehaven",
    tags: [
      [Misc.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Hsin, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Rectifier, Rarity.Epic],
    ],
  },
  {
    name: "Unspoken Rue",
    tags: [
      [Misc.Weapon, Rarity.Epic],
      [WeaponClass.Signature, Rarity.Epic],
      [Resonator.Suoming, Rarity.Epic],
      [Stars.Five, Rarity.Epic],
      [WeaponType.Sword, Rarity.Epic],
    ],
  },

  {
    name: "Lullaby",
    tags: [
      [Misc.Weapon, Rarity.Legendary],
      [WeaponClass.Signature, Rarity.Legendary],
      [Resonator.Lily, Rarity.Legendary],
      [Stars.Five, Rarity.Legendary],
      [WeaponType.Pistols, Rarity.Legendary],
    ],
  },

  {
    name: "Bloodpact's Pledge",
    tags: [
      [Misc.Weapon, Rarity.Wuwillion],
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
      [Misc.Weapon, Rarity.Common],
      [WeaponClass.Standard, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Broadblade, Rarity.Common],
    ],
  },
  {
    name: "Emerald of Genesis",
    tags: [
      [Misc.Weapon, Rarity.Common],
      [WeaponClass.Standard, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Sword, Rarity.Common],
    ],
    aliases: ["EOG"],
  },
  {
    name: "Static Mist",
    tags: [
      [Misc.Weapon, Rarity.Common],
      [WeaponClass.Standard, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Pistols, Rarity.Common],
    ],
  },
  {
    name: "Abyss Surges",
    tags: [
      [Misc.Weapon, Rarity.Common],
      [WeaponClass.Standard, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Gauntlets, Rarity.Common],
    ],
  },
  {
    name: "Cosmic Ripples",
    tags: [
      [Misc.Weapon, Rarity.Common],
      [WeaponClass.Standard, Rarity.Common],
      [Stars.Five, Rarity.Common],
      [WeaponType.Rectifier, Rarity.Common],
    ],
  },

  {
    name: "Phasic Homogenizer",
    tags: [
      [Misc.Weapon, Rarity.Uncommon],
      [WeaponClass.Standard, Rarity.Uncommon],
      [Stars.Five, Rarity.Uncommon],
      [WeaponType.Pistols, Rarity.Rare],
    ],
  },

  {
    name: "Radiance Cleaver",
    tags: [
      [Misc.Weapon, Rarity.Legendary],
      [WeaponClass.Standard, Rarity.Legendary],
      [Stars.Five, Rarity.Legendary],
      [WeaponType.Broadblade, Rarity.Legendary],
    ],
  },
  {
    name: "Laser Shearer",
    tags: [
      [Misc.Weapon, Rarity.Legendary],
      [WeaponClass.Standard, Rarity.Legendary],
      [Stars.Five, Rarity.Legendary],
      [WeaponType.Sword, Rarity.Legendary],
    ],
  },
  {
    name: "Pulsation Bracer",
    tags: [
      [Misc.Weapon, Rarity.Legendary],
      [WeaponClass.Standard, Rarity.Legendary],
      [Stars.Five, Rarity.Legendary],
      [WeaponType.Gauntlets, Rarity.Legendary],
    ],
  },
  {
    name: "Boson Astrolabe",
    tags: [
      [Misc.Weapon, Rarity.Legendary],
      [WeaponClass.Standard, Rarity.Legendary],
      [Stars.Five, Rarity.Legendary],
      [WeaponType.Rectifier, Rarity.Legendary],
    ],
  },

  // the 1-3★ weapons (encore.moe), asked only by type: the gacha's 3★ filler, the 2★ Tyro ones no one keeps,
  // and the 1★ Training one every new resonator arrives holding
  {
    name: "Broadblade of Night",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Broadblade, Rarity.Epic]],
  },
  {
    name: "Broadblade of Voyager",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Broadblade, Rarity.Epic]],
  },
  {
    name: "Guardian Broadblade",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Broadblade, Rarity.Epic]],
  },

  {
    name: "Tyro Broadblade",
    tags: [[Misc.Weapon, Rarity.Legendary], [Stars.Two, Rarity.Legendary], [WeaponType.Broadblade, Rarity.Legendary]],
  },

  {
    name: "Training Broadblade",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.One, Rarity.Rare], [WeaponType.Broadblade, Rarity.Uncommon]],
  },

  {
    name: "Sword of Night",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Sword, Rarity.Epic]],
  },
  {
    name: "Sword of Voyager",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Sword, Rarity.Epic]],
  },
  {
    name: "Guardian Sword",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Sword, Rarity.Epic]],
  },

  {
    name: "Tyro Sword",
    tags: [[Misc.Weapon, Rarity.Legendary], [Stars.Two, Rarity.Legendary], [WeaponType.Sword, Rarity.Legendary]],
  },

  {
    name: "Training Sword",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.One, Rarity.Rare], [WeaponType.Sword, Rarity.Uncommon]],
  },

  {
    name: "Pistols of Night",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Pistols, Rarity.Epic]],
  },
  {
    name: "Pistols of Voyager",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Pistols, Rarity.Epic]],
  },
  {
    name: "Guardian Pistols",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Pistols, Rarity.Epic]],
  },

  {
    name: "Tyro Pistols",
    tags: [[Misc.Weapon, Rarity.Legendary], [Stars.Two, Rarity.Legendary], [WeaponType.Pistols, Rarity.Legendary]],
  },

  {
    name: "Training Pistols",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.One, Rarity.Rare], [WeaponType.Pistols, Rarity.Uncommon]],
  },

  {
    name: "Gauntlets of Night",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Gauntlets, Rarity.Epic]],
  },
  {
    name: "Gauntlets of Voyager",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Gauntlets, Rarity.Epic]],
  },
  {
    name: "Guardian Gauntlets",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Gauntlets, Rarity.Epic]],
  },

  {
    name: "Tyro Gauntlets",
    tags: [[Misc.Weapon, Rarity.Legendary], [Stars.Two, Rarity.Legendary], [WeaponType.Gauntlets, Rarity.Legendary]],
  },

  {
    name: "Training Gauntlets",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.One, Rarity.Rare], [WeaponType.Gauntlets, Rarity.Uncommon]],
  },

  {
    name: "Rectifier of Night",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Rectifier, Rarity.Epic]],
  },
  {
    name: "Rectifier of Voyager",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Rectifier, Rarity.Epic]],
  },
  {
    name: "Guardian Rectifier",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Rectifier, Rarity.Epic]],
  },

  {
    name: "Tyro Rectifier",
    tags: [[Misc.Weapon, Rarity.Legendary], [Stars.Two, Rarity.Legendary], [WeaponType.Rectifier, Rarity.Legendary]],
  },

  {
    name: "Training Rectifier",
    tags: [[Misc.Weapon, Rarity.Rare], [Stars.One, Rarity.Rare], [WeaponType.Rectifier, Rarity.Uncommon]],
  },

  {
    name: "Originite: Type I",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Broadblade, Rarity.Epic]],
  },
  {
    name: "Originite: Type II",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Sword, Rarity.Epic]],
  },
  {
    name: "Originite: Type III",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Pistols, Rarity.Epic]],
  },
  {
    name: "Originite: Type IV",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Gauntlets, Rarity.Wuwillion]],
  },
  {
    name: "Originite: Type V",
    tags: [[Misc.Weapon, Rarity.Epic], [Stars.Three, Rarity.Epic], [WeaponType.Rectifier, Rarity.Epic]],
  },

  {
    name: "Beguiling Melody",
    tags: [[Misc.Weapon, Rarity.Legendary], [Stars.Three, Rarity.Legendary], [WeaponType.Broadblade, Rarity.Wuwillion]],
  },
];
