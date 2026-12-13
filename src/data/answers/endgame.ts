import type { Answer } from "../answer.js";
import { CharacterTrait, Endgame, Faction, MapRegion, MatrixVersion, Misc, Rarity, Season, Version } from "../tags.js";

export const ENDGAME: Answer[] = [
  // every Overlord and Calamity class boss (encore.moe's monster list), the ones without an echo included, and
  // Doubled Pawns Matrix's Matrix Mimic; which Tower, Hologram or Wastes rotations each fought in is unsourced
  {
    name: "Matrix Mimic",
    tags: [
      [Misc.Boss, Rarity.Common],
      [MatrixVersion.Endstate, Rarity.Common],
      [Version.V3_2, Rarity.Common],
    ],
  },

  {
    name: "Matrix Swarm",
    tags: [
      [Misc.Boss, Rarity.Legendary],
      [MatrixVersion.V3_4, Rarity.Legendary], [MatrixVersion.V3_5, Rarity.Legendary],
      [Version.V3_4, Rarity.Legendary],
    ],
  },

  {
    name: "Scar",
    tags: [
      [Misc.Boss, Rarity.Uncommon],
      [Misc.Npc, Rarity.Common],
      [Endgame.TowerOfAdversity, Rarity.Uncommon],
      [Season.Range5_8, Rarity.Uncommon],
      [Season.Only13, Rarity.Uncommon],
      [Season.Only16, Rarity.Uncommon],
      [Season.Only19, Rarity.Uncommon],
      [Season.Only24, Rarity.Uncommon],
      [Season.Only30, Rarity.Uncommon],
      [Season.Range32_33, Rarity.Uncommon],
      [Season.Only35, Rarity.Uncommon],
      [Season.Only40, Rarity.Uncommon],
      [MatrixVersion.V3_3, Rarity.Uncommon],
      [Version.V1_0, Rarity.Uncommon],
      [Faction.TheFractsidus, Rarity.Uncommon],
      [CharacterTrait.NpcResonator, Rarity.Common, "teleportation and space"],
      [MapRegion.Huanglong, Rarity.Uncommon],
    ],
    aliases: ["Scar: Lightbane Reversal", "Scar: Aberrant Nightmare"],
  },

  {
    name: "Vessel of the Fallen Dream",
    tags: [
      [Misc.Boss, Rarity.Legendary],
      [Version.V2_2, Rarity.Legendary],
    ],
  },
  {
    name: "Apex Champion of the Citadel",
    tags: [
      [Misc.Boss, Rarity.Legendary],
      [Version.V2_4, Rarity.Legendary],
    ],
  },
  {
    name: "Eternal Husk of Sovereign",
    tags: [
      [Misc.Boss, Rarity.Legendary],
      [Version.V2_6, Rarity.Legendary],
    ],
  },
  {
    name: "Star Gazer of Silent Void",
    tags: [
      [Misc.Boss, Rarity.Legendary],
      [Version.V3_0, Rarity.Legendary],
    ],
  },
  {
    name: "Feral Meltdown",
    tags: [
      [Misc.Boss, Rarity.Legendary],
      [Version.V3_0, Rarity.Legendary],
    ],
  },
  {
    name: "Voidworm",
    tags: [
      [Misc.Boss, Rarity.Legendary],
      [Version.V3_0, Rarity.Legendary],
    ],
  },
  {
    name: "Stellar Wayfarer",
    tags: [
      [Misc.Boss, Rarity.Legendary],
      [Version.V3_1, Rarity.Legendary],
    ],
  },
  {
    name: "Desolate Apparition",
    tags: [
      [Misc.Boss, Rarity.Legendary],
      [Version.V3_1, Rarity.Legendary],
    ],
  },
  {
    name: "Aleph-1's Creation",
    tags: [
      [Misc.Boss, Rarity.Legendary],
      [Version.V3_3, Rarity.Legendary],
    ],
  },

  // Whimpering Wastes' Tokens, every one any season offered (seasons 1-26, the standing pool by its Start/EndSeason;
  // the game data's slashbufftoitem, named by encore.moe's item data); the more seasons it ran, the commoner
  {
    name: "Reveler Captain's Seal",
    tags: [
      [Misc.Token, Rarity.Common, "amplifies all Attribute DMG 25%"],
      [Season.Range1_26, Rarity.Common],
    ],
  },
  {
    name: "Falling Star that Tears Fate Apart",
    tags: [
      [Misc.Token, Rarity.Common, "permanent Burning Waves, 50% more DMG"],
      [Season.Only8, Rarity.Common],
      [Season.Range10_11, Rarity.Common],
      [Season.Range13_14, Rarity.Common],
    ],
  },
  {
    name: "The Scale of Heart and Soul",
    tags: [
      [Misc.Token, Rarity.Common, "Tune Strain - Shifting 40% DMG, Tune Break bonus"],
      [Season.Range20_23, Rarity.Common],
      [Season.Only26, Rarity.Common],
    ],
    aliases: ["Scale of Heart and Soul"],
  },
  {
    name: "Gaze that Drowns in Dream",
    tags: [
      [Misc.Token, Rarity.Common, "Electro/Aero DMG Bonus, Ember on shield"],
      [Season.Range8_9, Rarity.Common],
      [Season.Range12_13, Rarity.Common],
    ],
    aliases: ["The Gaze that Drowns in Dream"],
  },
  {
    name: "The Eye That Gazes into the Abyss",
    tags: [
      [Misc.Token, Rarity.Common, "Glacio Chafe DMG taken up 50%"],
      [Season.Range17_19, Rarity.Common],
      [Season.Only21, Rarity.Common],
    ],
    aliases: ["Eye That Gazes into the Abyss"],
  },

  {
    name: "Fusion Eroded Coin",
    tags: [
      [Misc.Token, Rarity.Common, "Fusion DMG +20%"],
    ],
    aliases: ["Fusion"],
  },
  {
    name: "Glacio Eroded Coin",
    tags: [
      [Misc.Token, Rarity.Common, "Glacio DMG +20%"],
    ],
    aliases: ["Glacio"],
  },
  {
    name: "Electro Eroded Coin",
    tags: [
      [Misc.Token, Rarity.Common, "Electro DMG +20%"],
    ],
    aliases: ["Electro"],
  },
  {
    name: "Aero Eroded Coin",
    tags: [
      [Misc.Token, Rarity.Common, "Aero DMG +20%"],
    ],
    aliases: ["Aero"],
  },
  {
    name: "Spectro Eroded Coin",
    tags: [
      [Misc.Token, Rarity.Common, "Spectro DMG +20%"],
    ],
    aliases: ["Spectro"],
  },
  {
    name: "Havoc Eroded Coin",
    tags: [
      [Misc.Token, Rarity.Common, "Havoc DMG +20%"],
    ],
    aliases: ["Havoc"],
  },
  {
    name: "A Breeze from Faraway Shores",
    tags: [
      [Misc.Token, Rarity.Rare, "Aero Erosion stacks Aero DMG Bonus"],
      [Season.Range5_6, Rarity.Rare],
      [Season.Only9, Rarity.Rare],
    ],
    aliases: ["Breeze from Faraway Shores"],
  },
  {
    name: "Haven that Gleams Elegantly",
    tags: [
      [Misc.Token, Rarity.Rare, "Fusion DMG Bonus, Ember on Echo Skill"],
      [Season.Range9_10, Rarity.Rare],
      [Season.Only12, Rarity.Rare],
    ],
    aliases: ["The Haven that Gleams Elegantly"],
  },
  {
    name: "A Question with Many Answers",
    tags: [
      [Misc.Token, Rarity.Rare, "ignore 20% DEF vs Negative Statuses"],
      [Season.Range10_12, Rarity.Rare],
    ],
    aliases: ["Question with Many Answers"],
  },
  {
    name: "Torch that Ignites the Lasting Night",
    tags: [
      [Misc.Token, Rarity.Rare, "Aero DMG +35%, Echo Skill DMG taken +30%"],
      [Season.Range15_16, Rarity.Rare],
      [Season.Only24, Rarity.Rare],
    ],
    aliases: ["The Torch that Ignites the Lasting Night"],
  },
  {
    name: "Silver Shuttle Faring through Dream",
    tags: [
      [Misc.Token, Rarity.Rare, "Fusion and Fusion Burst DMG taken up"],
      [Season.Range17_18, Rarity.Rare],
      [Season.Only20, Rarity.Rare],
    ],
    aliases: ["The Silver Shuttle Faring through Dream"],
  },
  {
    name: "The Mirror Reflecting the Beyond",
    tags: [
      [Misc.Token, Rarity.Rare, "60% more DMG after Havoc Bane"],
      [Season.Range19_20, Rarity.Rare],
      [Season.Only24, Rarity.Rare],
    ],
    aliases: ["Mirror Reflecting the Beyond"],
  },
  {
    name: "Lamp That Illuminates the Illusion",
    tags: [
      [Misc.Token, Rarity.Rare, "shields stack Fusion and Heavy Attack DMG"],
      [Season.Range21_23, Rarity.Rare],
    ],
    aliases: ["The Lamp That Illuminates the Illusion"],
  },
  {
    name: "Assistance: Rare Pact",
    tags: [
      [Misc.Token, Rarity.Rare, "summons a support Echo"],
    ],
    aliases: ["Assistance Rare Pact", "Rare Pact"],
  },

  {
    name: "The Gospel that Receives Harmonized Praise",
    tags: [
      [Misc.Token, Rarity.Rare, "Intro: team Crit. Rate 40%, Crit. DMG 80%"],
      [Season.Only1, Rarity.Rare],
      [Season.Only3, Rarity.Rare],
    ],
    aliases: ["Gospel that Receives Harmonized Praise"],
  },
  {
    name: "The Sails that Display Endeavor",
    tags: [
      [Misc.Token, Rarity.Rare, "Liberation amplifies Resonance Skill DMG 90%"],
      [Season.Only1, Rarity.Rare],
      [Season.Only5, Rarity.Rare],
    ],
    aliases: ["Sails that Display Endeavor"],
  },
  {
    name: "The Ambition that Lies Hidden",
    tags: [
      [Misc.Token, Rarity.Rare, "Spectro DMG per Spectro Frazzle stack"],
      [Season.Range1_2, Rarity.Rare],
    ],
    aliases: ["Ambition that Lies Hidden"],
  },
  {
    name: "The Gaze that Pierces Through Time",
    tags: [
      [Misc.Token, Rarity.Rare, "Coordinated Attacks stack Basic Attack DMG"],
      [Season.Only3, Rarity.Rare],
      [Season.Only6, Rarity.Rare],
    ],
    aliases: ["Gaze that Pierces Through Time"],
  },
  {
    name: "The Stigma that Signifies Vainglory",
    tags: [
      [Misc.Token, Rarity.Rare, "mid-air DMG amplified 80%"],
      [Season.Only5, Rarity.Rare],
      [Season.Only11, Rarity.Rare],
    ],
    aliases: ["Stigma that Signifies Vainglory"],
  },
  {
    name: "Whispers from Dim Abyss",
    tags: [
      [Misc.Token, Rarity.Rare, "Fusion DMG Bonus, Liberation Energy refund"],
      [Season.Range6_7, Rarity.Rare],
    ],
    aliases: ["Whispers from the Dim Abyss"],
  },
  {
    name: "Sail Against the Storm",
    tags: [
      [Misc.Token, Rarity.Rare, "Echo Skills stack Havoc DMG"],
      [Season.Range7_8, Rarity.Rare],
    ],
  },
  {
    name: "Blueprint Where Stars Are Etched",
    tags: [
      [Misc.Token, Rarity.Rare, "Fusion DMG Bonus, Fusion Burst DMG taken +100%"],
      [Season.Range14_15, Rarity.Rare],
    ],
    aliases: ["The Blueprint Where Stars Are Etched"],
  },
  {
    name: "Whispers of an Undying Grudge",
    tags: [
      [Misc.Token, Rarity.Rare, "Spectro, Basic and Heavy Attack DMG up"],
      [Season.Range18_19, Rarity.Rare],
    ],
  },
  {
    name: "The Craft of Endless Inspiration",
    tags: [
      [Misc.Token, Rarity.Rare, "Electro Flare and Unison Response DMG up"],
      [Season.Range23_24, Rarity.Rare],
    ],
    aliases: ["Craft of Endless Inspiration"],
  },
  {
    name: "The Echoes Shattering the Night",
    tags: [
      [Misc.Token, Rarity.Rare, "Intro Fusion DMG, Basic Attack DMG +30%"],
      [Season.Range25_26, Rarity.Rare],
    ],
    aliases: ["Echoes Shattering the Night"],
  },
  {
    name: "Judgment Lost Flag",
    tags: [
      [Misc.Token, Rarity.Rare, "Intro: team Crit. DMG +40%"],
    ],
    aliases: ["Judgement Lost Flag"],
  },
  {
    name: "Absolver Captain's Seal",
    tags: [
      [Misc.Token, Rarity.Rare, "Liberation: Basic Attack Crit. DMG, Skill cooldown cut"],
      [Season.Range1_13, Rarity.Rare],
    ],
  },

  {
    name: "Sermon Lost Flag",
    tags: [
      [Misc.Token, Rarity.Epic, "Basic Attacks stack Basic Attack amplify"],
    ],
  },
  {
    name: "Hunting Lost Flag",
    tags: [
      [Misc.Token, Rarity.Epic, "hits stack Heavy Attack amplify"],
    ],
  },
  {
    name: "Plunderer Captain's Seal",
    tags: [
      [Misc.Token, Rarity.Uncommon, "HP regen, Electro burst on 6th heal"],
      [Season.Range1_13, Rarity.Uncommon],
    ],
  },
  {
    name: "Pilgrim Captain's Seal",
    tags: [
      [Misc.Token, Rarity.Epic, "Skill cuts Liberation cooldown and refunds Energy"],
      [Season.Range1_13, Rarity.Epic],
    ],
  },
  {
    name: "Hymn to the End",
    tags: [
      [Misc.Token, Rarity.Epic, "Heavy Attack and Electro DMG amplified 50%"],
      [Season.Only7, Rarity.Epic],
    ],
  },
  {
    name: "The Clock of Doomed Future",
    tags: [
      [Misc.Token, Rarity.Epic, "Tune Rupture DMG: team ATK and Crit. DMG +30%"],
      [Season.Only13, Rarity.Epic],
    ],
    aliases: ["Clock of Doomed Future"],
  },
  {
    name: "Cradle That Holds the Void",
    tags: [
      [Misc.Token, Rarity.Epic, "Ember on Negative Statuses, team DMG bonus"],
      [Season.Only16, Rarity.Epic],
    ],
    aliases: ["The Cradle That Holds the Void"],
  },
  {
    name: "The Wish with Husk Alone",
    tags: [
      [Misc.Token, Rarity.Epic, "Electro DMG taken +30%, Intro Electro boost"],
      [Season.Only22, Rarity.Epic],
    ],
    aliases: ["Wish with Husk Alone"],
  },
  {
    name: "The Silence Adrift on the Waves",
    tags: [
      [Misc.Token, Rarity.Epic, "Tunability - Shifting: team ATK 30%, Crit. DMG 60%"],
      [Season.Only25, Rarity.Epic],
    ],
    aliases: ["Silence Adrift on the Waves"],
  },
  {
    name: "The Paean of the Azure Hunt",
    tags: [
      [Misc.Token, Rarity.Epic, "50% more Echo Skill DMG"],
      [Season.Only25, Rarity.Epic],
    ],
    aliases: ["Paean of the Azure Hunt"],
  },
  {
    name: "The Bonds That Burst into Leaves",
    tags: [
      [Misc.Token, Rarity.Epic, "Tune Concord - Shifting: team DMG +30%"],
      [Season.Only26, Rarity.Epic],
    ],
    aliases: ["Bonds That Burst into Leaves"],
  },

  {
    name: "The Blood Pact that Corrupts to the Core",
    tags: [
      [Misc.Token, Rarity.Legendary, "every 10 hits: Liberation DMG +120%"],
      [Season.Only2, Rarity.Legendary],
    ],
    aliases: ["Blood Pact that Corrupts to the Core"],
  },
  {
    name: "The Revelry that Unveils Mysteries",
    tags: [
      [Misc.Token, Rarity.Legendary, "mid-air DMG amplified 55%"],
      [Season.Only2, Rarity.Legendary],
    ],
    aliases: ["Revelry that Unveils Mysteries"],
  },
  {
    name: "The Call that Comes from a Lost Land",
    tags: [
      [Misc.Token, Rarity.Legendary, "Liberations stack team Resonance Skill DMG"],
      [Season.Only3, Rarity.Legendary],
    ],
    aliases: ["Call that Comes from a Lost Land"],
  },
  {
    name: "The Wave that Cleanses the World",
    tags: [
      [Misc.Token, Rarity.Legendary, "Liberation grants stacking Spectro DMG Bonus"],
      [Season.Only4, Rarity.Legendary],
    ],
    aliases: ["Wave that Cleanses the World"],
  },
  {
    name: "The Resolve that Burns for All or Nothing",
    tags: [
      [Misc.Token, Rarity.Legendary, "Intro: team Liberation DMG Bonus +150%"],
      [Season.Only4, Rarity.Legendary],
    ],
    aliases: ["Resolve that Burns for All or Nothing"],
  },
  {
    name: "Inscriber - Lone Light in the Long Night",
    tags: [
      [Misc.Token, Rarity.Legendary, "DMG taken +15%, Tune Rupture +50%"],
      [Season.Since14, Rarity.Legendary],
    ],
    aliases: ["Inscriber Lone Light in the Long Night"],
  },
  {
    name: "Hopebearer - Lone Light in the Long Night",
    tags: [
      [Misc.Token, Rarity.Legendary, "DMG taken +15%, more DMG vs Tune Strain"],
      [Season.Since14, Rarity.Legendary],
    ],
    aliases: ["Hopebearer Lone Light in the Long Night"],
  },
  {
    name: "Fabricator - Lone Light in the Long Night",
    tags: [
      [Misc.Token, Rarity.Legendary, "DMG taken +15%, Echo Skill DMG +25%"],
      [Season.Since14, Rarity.Legendary],
    ],
    aliases: ["Fabricator Lone Light in the Long Night"],
  },
  {
    name: "Solacer - Lone Light in the Long Night",
    tags: [
      [Misc.Token, Rarity.Legendary, "DMG taken +15%, Negative Status DMG boost"],
      [Season.Since14, Rarity.Legendary],
    ],
    aliases: ["Solacer Lone Light in the Long Night"],
  },
  {
    name: "The Finale that Fails to Reach",
    tags: [
      [Misc.Token, Rarity.Legendary, "kills stack team ATK +9%"],
      [Season.Only4, Rarity.Legendary],
    ],
    aliases: ["Finale that Fails to Reach"],
  },

  // four seasons on the menu, and the game's own typo in its name ("Barreness")
  {
    name: "Frostlands Where Barreness Thrives",
    tags: [
      [Misc.Token, Rarity.Wuwillion, "30% more DMG vs Tune Shifting/Interfered"],
      [Season.Range14_17, Rarity.Wuwillion],
    ],
    aliases: ["Frostlands Where Barrenness Thrives"],
  },
];
