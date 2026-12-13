import type { Answer } from "../answer.js";
import { CharacterTrait, CosmeticType, Country, CraftType, Endgame, Faction, MapRegion, MatrixVersion, Misc, Rarity, Version } from "../tags.js";

export const TOPICS: Answer[] = [
  // questions whose answers are not resonators or gear: researched lists, a rarity on each tag
  // Source: 3.8.0 release datamine (github Arikatsu/WutheringWaves_Data: BinData/area/area.json + en MultiText titles),
  // cross-checked with the encore.moe map list; nations from Country_*_Title, map layers from State_*_Title.
  { name: "Huanglong", tags: [[Misc.Place, Rarity.Common]] },
  { name: "Rinascita", tags: [[Misc.Place, Rarity.Common]] },
  { name: "Roya Frostlands", tags: [[Misc.Place, Rarity.Common]], aliases: ["Roya"] },
  { name: "Lahai-Roi", tags: [[Misc.Place, Rarity.Common], [MapRegion.LahaiRoi, Rarity.Common]] },
  { name: "The Black Shores", tags: [[Misc.Place, Rarity.Common]] },
  { name: "Jinzhou", tags: [[Misc.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Common]] },
  { name: "Ragunna", tags: [[Misc.Place, Rarity.Common], [MapRegion.Rinascita, Rarity.Common]] },
  { name: "Septimont", tags: [[Misc.Place, Rarity.Common], [MapRegion.Rinascita, Rarity.Common]] },

  { name: "Central Plains", tags: [[Misc.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Desorock Highland", tags: [[Misc.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Dim Forest", tags: [[Misc.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Gorges of Spirits", tags: [[Misc.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  {
    name: "Port City of Guixu",
    tags: [[Misc.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]],
    aliases: ["Guixu"],
  },
  {
    name: "Tiger's Maw",
    tags: [[Misc.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]],
    aliases: ["Hukou"],
  },
  { name: "Whining Aix's Mire", tags: [[Misc.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Wuming Bay", tags: [[Misc.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Norfall Barrens", tags: [[Misc.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Mt. Firmament", tags: [[Misc.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Mengzhou", tags: [[Misc.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Tethys' Deep", tags: [[Misc.Place, Rarity.Rare], [MapRegion.TheBlackShores, Rarity.Uncommon]] },
  { name: "Ragunna City", tags: [[Misc.Place, Rarity.Common], [MapRegion.Rinascita, Rarity.Uncommon]] },
  { name: "Avinoleum", tags: [[Misc.Place, Rarity.Common], [MapRegion.Rinascita, Rarity.Uncommon]] },
  { name: "Vault Underground", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Uncommon]] },
  {
    name: "Fabricatorium of the Deep",
    tags: [[Misc.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Uncommon]],
    aliases: ["Fabricatorium"],
  },
  {
    name: "Riccioli Islands",
    tags: [[Misc.Place, Rarity.Common], [MapRegion.Rinascita, Rarity.Uncommon]],
    aliases: ["Riccioli"],
  },
  { name: "Sanguis Plateaus", tags: [[Misc.Place, Rarity.Common], [MapRegion.Rinascita, Rarity.Uncommon]] },
  {
    name: "Startorch Academy",
    tags: [[Misc.Place, Rarity.Uncommon], [MapRegion.LahaiRoi, Rarity.Uncommon],
      [Misc.Organization, Rarity.Common]],
    aliases: ["Startorch"],
  },
  { name: "Dimmr Plains", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Uncommon]] },
  { name: "Xuanfang Hold", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Uncommon]] },
  // 4.0's region, announced (Nov 18 2026) as its story's setting
  { name: "New Federation", tags: [[Misc.Place, Rarity.Rare]] },
  {
    name: "Ashinohara",
    tags: [[Misc.Place, Rarity.Rare, "Hiyuki and Chisa's homeland"]],
  },

  { name: "Tethys Hub", tags: [[Misc.Place, Rarity.Rare], [MapRegion.TheBlackShores, Rarity.Rare]] },
  { name: "Black Shores Archipelago", tags: [[Misc.Place, Rarity.Rare], [MapRegion.TheBlackShores, Rarity.Rare]] },
  { name: "Simulacrum Nexus of Mengzhou", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Western Fang Peaks", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Southern Yuan Hills", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Eastern Xuan Peaks", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Chronorift Metropolis", tags: [[Misc.Place, Rarity.Rare]] },
  { name: "Honami City", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Ashinohara, Rarity.Rare]] },
  { name: "Beohr Waters", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Fagaceae Peninsula", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Thessaleo Fells", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Nimbus Sanctum", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Penitent's End", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Hallowed Reach", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Whisperwind Haven", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Averardo Vault", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Starward Riseway", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Fangspire Chasm", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Bjartr Woods", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Stagnant Run", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Rebirth Uplands", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Etching Plains", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Mawburrow Desert", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Giant's Gaze", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Frostlands Surface", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Frostlands Transit Port", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Mount Gjallar", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Starblind Crashsite", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Upphaf Forest Ruins", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Tidelost Forest", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Polar Research Outpost", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Solisia Landing", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Sealed Fissure", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Silent Crag", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Dimmr Deep", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  // 4.0's first map, as announced (Noisy Pixel, Dec 11)
  { name: "Sierra Buffalo", tags: [[Misc.Place, Rarity.Rare], [MapRegion.TheNewFederation, Rarity.Rare]] },
  {
    name: "Tower of Adversity",
    tags: [[Misc.Place, Rarity.Rare], [Misc.GameMode, Rarity.Common], [MapRegion.Huanglong, Rarity.Rare]],
    aliases: ["TOA"],
  },
  { name: "Gubei Pass", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Camp Overwatch", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Fogveil Pagoda", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  {
    name: "Spacetrek Collective",
    tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare], [Misc.Organization, Rarity.Rare]],
  },
  { name: "Solisylum", tags: [[Misc.Place, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Rare]] },
  { name: "Egla Town", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Capitoline Hill", tags: [[Misc.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  {
    name: "Chongzhou",
    tags: [[Misc.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]],
  },
  {
    name: "Yuezhou",
    tags: [[Misc.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]],
  },
  { name: "Solaris-3", tags: [[Misc.Place, Rarity.Rare, "the planet itself"]], aliases: ["Solaris"] },
  {
    name: "Land of Xuanfang",
    tags: [[Misc.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]],
  },

  { name: "Bell-Borne Ravine", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Clouded Cliffs", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Qichi Village", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Xiehua Village", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Taoyuan Vale", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Misty Coast", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Sea of Flames", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Nostalgia Isle", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Tiger's Maw Mine", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Port Gunchao", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Hongzhen", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Tianqu Tree", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Huizhen Plaza", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Xuanfang Square", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Xuanfang Huaxu Academy", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Gate of Xuanfang", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Xianling Village", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Thousandfold Foundry", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Eidoscope", tags: [[Misc.Place, Rarity.Epic], [MapRegion.TheBlackShores, Rarity.Epic]] },
  { name: "Haven of Sprouts", tags: [[Misc.Place, Rarity.Epic], [MapRegion.TheBlackShores, Rarity.Epic]] },
  { name: "TD Observatory", tags: [[Misc.Place, Rarity.Epic], [MapRegion.TheBlackShores, Rarity.Epic]] },
  {
    name: "Montelli Quarter",
    tags: [[Misc.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]],
    aliases: ["Montelli"],
  },
  {
    name: "Order of the Deep",
    tags: [[Misc.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic], [Misc.Organization, Rarity.Common]],
  },
  { name: "Silver Moon Grove", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Polyphemos Windmills", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Oakheart Highcourt", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Porto-Veno Castle", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Atrium of Reflections", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Port of Riccioli", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Helm Village", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Drake's Island", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Titanbone Expanse", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Mournfell Canyon", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Hunter's Den", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Maroonwood", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Murmurstown", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Sundermere", tags: [[Misc.Place, Rarity.Epic], [MapRegion.LahaiRoi, Rarity.Epic]] },
  { name: "Exospine Barrows", tags: [[Misc.Place, Rarity.Epic], [MapRegion.LahaiRoi, Rarity.Epic]] },
  { name: "Haldarheim", tags: [[Misc.Place, Rarity.Epic], [MapRegion.LahaiRoi, Rarity.Epic]] },
  { name: "Spacetrek Observatory", tags: [[Misc.Place, Rarity.Epic], [MapRegion.LahaiRoi, Rarity.Epic]] },
  { name: "Roya Icebreak Port", tags: [[Misc.Place, Rarity.Epic], [MapRegion.LahaiRoi, Rarity.Epic]] },
  { name: "SkyArk Space Station", tags: [[Misc.Place, Rarity.Epic], [MapRegion.LahaiRoi, Rarity.Epic]] },
  { name: "Ginnungamere", tags: [[Misc.Place, Rarity.Epic], [MapRegion.LahaiRoi, Rarity.Epic]] },
  { name: "Heartscape Labyrinth", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  {
    name: "Federated Cities",
    tags: [[Misc.Place, Rarity.Epic, "Lily's homeland"]],
  },
  {
    name: "Night City",
    tags: [[Misc.Place, Rarity.Epic, "Cyberpunk: Edgerunners"]],
  },
  {
    name: "Lawless Zone",
    tags: [[Misc.Place, Rarity.Epic], [MapRegion.TheNewFederation, Rarity.Epic]],
  },
  {
    name: "Yuan Fortress",
    tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]],
  },
  { name: "Huating", tags: [[Misc.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  {
    name: "Court of Savantae",
    tags: [
      [Misc.Place, Rarity.Epic],
      [MapRegion.Huanglong, Rarity.Epic],
      [Misc.Organization, Rarity.Legendary],
    ],
    aliases: ["Savantae"],
  },

  { name: "Minos Sewers", tags: [[Misc.Place, Rarity.Legendary], [MapRegion.Rinascita, Rarity.Legendary]] },
  { name: "Changzhuang", tags: [[Misc.Place, Rarity.Legendary], [MapRegion.Huanglong, Rarity.Legendary]] },
  {
    name: "Petalfall Village",
    tags: [[Misc.Place, Rarity.Legendary, "Camellya's village as Lady Flora"]],
  },
  { name: "Caidong Peak", tags: [[Misc.Place, Rarity.Legendary], [MapRegion.Huanglong, Rarity.Legendary]] },
  { name: "Cliffside Harbor", tags: [[Misc.Place, Rarity.Legendary, "lore: Lupa voice line"]] },
  {
    name: "Jinmen Pass",
    tags: [[Misc.Place, Rarity.Legendary], [MapRegion.Huanglong, Rarity.Legendary]],
  },

  { name: "Mingting", tags: [[Misc.Place, Rarity.Wuwillion], [MapRegion.Huanglong, Rarity.Wuwillion]] },

  // encore.moe's live currency, Convene and shop items (region, mode and fishing shops; one-off events left out);
  // Waveplates spend like one
  { name: "Astrite", tags: [[Misc.Currency, Rarity.Common]] },
  { name: "Lunite", tags: [[Misc.Currency, Rarity.Common]] },
  { name: "Shell Credit", tags: [[Misc.Currency, Rarity.Common]] },

  { name: "Radiant Tide", tags: [[Misc.Currency, Rarity.Common]] },
  { name: "Lustrous Tide", tags: [[Misc.Currency, Rarity.Common]] },
  { name: "Forging Tide", tags: [[Misc.Currency, Rarity.Rare]] },
  { name: "Afterglow Coral", tags: [[Misc.Currency, Rarity.Uncommon]] },
  { name: "Oscillated Coral", tags: [[Misc.Currency, Rarity.Common]] },

  { name: "Illusive Coral", tags: [[Misc.Currency, Rarity.Rare]] },
  { name: "Hazard Record", tags: [[Misc.Currency, Rarity.Rare], [Endgame.TowerOfAdversity, Rarity.Rare]] },
  { name: "Data Set", tags: [[Misc.Currency, Rarity.Rare], [Endgame.TacticalHologram, Rarity.Rare]] },
  { name: "Wood-textured Shard", tags: [[Misc.Currency, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Monnaie", tags: [[Misc.Currency, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },

  { name: "Dreamcatcher Tide", tags: [[Misc.Currency, Rarity.Epic]] },
  { name: "Shadowforge Tide", tags: [[Misc.Currency, Rarity.Epic]] },
  { name: "Voucher of Reciprocal Tides", tags: [[Misc.Currency, Rarity.Epic]] },
  { name: "Module", tags: [[Misc.Currency, Rarity.Epic], [MapRegion.LahaiRoi, Rarity.Epic]] },
  { name: "Encrypted Data", tags: [[Misc.Currency, Rarity.Epic], [MatrixVersion.Endstate, Rarity.Epic]] },
  { name: "Token of Radiance", tags: [[Misc.Currency, Rarity.Epic, "Peaks of Prestige"]] },
  { name: "Trial Coin", tags: [[Misc.Currency, Rarity.Epic, "Tactical Hologram: Phantom Pain"]] },
  { name: "Waveplate", tags: [[Misc.Currency, Rarity.Epic, "stamina"]] },

  { name: "Synchro Coin", tags: [[Misc.Currency, Rarity.Legendary, "Simulation Training"]] },
  { name: "Sparring Coin", tags: [[Misc.Currency, Rarity.Legendary, "the Skyworks"]] },
  { name: "Nightmarket Token", tags: [[Misc.Currency, Rarity.Legendary, "the Gilded Nightmarket"]] },
  { name: "Nameless Coin", tags: [[Misc.Currency, Rarity.Legendary]] },
  { name: "Stardock Voucher", tags: [[Misc.Currency, Rarity.Legendary, "the Stardock Market"]] },

  { name: "Riccioli Fishery Coin", tags: [[Misc.Currency, Rarity.Wuwillion]] },

  // the permanent modes (prydwen, bluestacks, game8 guides; mode shops in encore.moe's items); events left out
  { name: "Whimpering Wastes", tags: [[Misc.GameMode, Rarity.Common]] },
  {
    name: "Illusive Realm",
    tags: [[Misc.GameMode, Rarity.Common], [Misc.Waveplates, Rarity.Rare, "Thousand Gateways' Remnant Crystal"]],
  },

  { name: "Depths of Illusive Realm", tags: [[Misc.GameMode, Rarity.Rare]] },
  { name: "Endstate Matrix", tags: [[Misc.GameMode, Rarity.Rare]], aliases: ["Doubled Pawns Matrix"] },

  {
    name: "Boss Challenge",
    tags: [
      [Misc.GameMode, Rarity.Rare],
      [Misc.Waveplates, Rarity.Common, "60 Waveplates: Overlord and Calamity bosses' ascension materials"],
    ],
    aliases: ["Bosses", "World Boss", "Field Boss", "Overlord Boss", "Boss Fights"],
  },
  {
    name: "Tacet Field",
    tags: [
      [Misc.GameMode, Rarity.Rare],
      [Misc.Waveplates, Rarity.Common, "60 Waveplates: Echoes, Tuners, Sealed Tubes"],
    ],
    aliases: ["Tacet Field Cleanup", "Tacet Fields", "Tacet Suppression"],
  },
  {
    name: "Forgery Challenge",
    tags: [
      [Misc.GameMode, Rarity.Rare],
      [Misc.Waveplates, Rarity.Common, "40 Waveplates: weapon and skill materials"],
    ],
    aliases: ["Forgery", "Forgeries", "Forgery Challenges", "Forgery Domain"],
  },
  { name: "Peaks of Prestige", tags: [[Misc.GameMode, Rarity.Rare, "card duels"]] },
  { name: "Tactical Hologram: Calamity", tags: [[Misc.GameMode, Rarity.Rare]] },

  { name: "Tactical Hologram: Phantom Pain", tags: [[Misc.GameMode, Rarity.Epic]] },
  {
    name: "Weekly Challenge",
    tags: [[Misc.GameMode, Rarity.Epic], [Misc.Waveplates, Rarity.Uncommon, "60 Waveplates, 3 claims a week"]],
    aliases: ["Weekly Boss", "Weekly Bosses", "Weeklies"],
  },
  { name: "Nightmare Nest", tags: [[Misc.GameMode, Rarity.Epic]], aliases: ["Nightmare Field"] },
  { name: "Fishing", tags: [[Misc.GameMode, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },

  { name: "Tacet Discord Nest", tags: [[Misc.GameMode, Rarity.Legendary], [Version.V3_x, Rarity.Legendary]] },

  {
    name: "Simulation Training",
    tags: [
      [Misc.GameMode, Rarity.Wuwillion],
      [Misc.Waveplates, Rarity.Uncommon, "40 Waveplates: EXP and Shell Credits"],
    ],
    aliases: ["Simulation Challenge", "Sim Training", "Simulation Training Ground"],
  },
  // the region-named Simulation Challenge grounds beside Jinzhou's (instancedungeonentrance 4042-4044): no Place or
  // MapRegion, which would make them regions
  {
    name: "Gladiator's Portrait",
    tags: [
      [Misc.Waveplates, Rarity.Epic, "Rinascita's Simulation Challenge ground, 40 Waveplates"],
      [Version.V2_0, Rarity.Epic],
    ],
  },
  {
    name: "Sparring Ground",
    tags: [
      [Misc.Waveplates, Rarity.Legendary, "Xuanfang Hold's Simulation Challenge ground, 40 Waveplates"],
      [Version.V3_5, Rarity.Legendary],
    ],
  },
  {
    name: "B.1.N.G.O.",
    tags: [
      [Misc.Waveplates, Rarity.Legendary, "Startorch Academy's Simulation ground, named for its robot"],
      [Version.V3_0, Rarity.Legendary],
    ],
    aliases: ["BINGO"],
  },

  // the Utilities menu (encore.moe's Utility items, wuthering.gg), the Glider and Flight
  {
    name: "Grapple",
    tags: [
      [Misc.Tool, Rarity.Common, "pulls you to grapple points; from the first quest, First Resonance"],
    ],
    aliases: ["Grappling Hook"],
  },
  { name: "Sensor", tags: [[Misc.Tool, Rarity.Common, "scans for clues and hidden objects; from First Resonance"]] },
  { name: "Levitator", tags: [[Misc.Tool, Rarity.Common, "lifts and moves objects; from First Resonance"]] },

  {
    name: "Glider",
    tags: [
      [Misc.Cosmetic, Rarity.Common],
      [Misc.Tool, Rarity.Common, "glides down from heights; from the Prologue"],
    ],
    aliases: ["Glide", "Gliders", "Glider Skin", "Glider Skins"],
  },
  {
    name: "Lootmapper",
    tags: [
      [Misc.Tool, Rarity.Common, "finds Supply Chests and Tidal Heritage; a permit per region"],
    ],
  },
  {
    name: "Casket Sonar",
    tags: [
      [Misc.Tool, Rarity.Rare, "finds Sonance Caskets; a permit per region, Sonar Circuits to recharge"],
    ],
  },
  { name: "Camera", tags: [[Misc.Tool, Rarity.Uncommon, "photo mode"]] },

  {
    name: "Expedition Motorbike",
    tags: [
      [Misc.Tool, Rarity.Rare, "a vehicle"], [Version.V3_0, Rarity.Rare],
    ],
    aliases: ["Motorbike"],
  },
  {
    name: "Flight",
    tags: [
      [Misc.Tool, Rarity.Rare, "flying"], [Version.V2_0, Rarity.Rare], [Version.V2_6, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [MapRegion.Huanglong, Rarity.Rare],
      [MapRegion.TheBlackShores, Rarity.Rare],
    ],
  },
  { name: "Waypoint", tags: [[Misc.Tool, Rarity.Rare, "a Resonance Beacon you place yourself; costs a core module"]] },
  // 4.0's free mech for land, sea and air, as announced
  {
    name: "Strider Mechsuit",
    tags: [
      [Misc.Tool, Rarity.Rare, "a mech for land, sea and air"],
      [Version.V4_0, Rarity.Rare],
      [MapRegion.TheNewFederation, Rarity.Rare],
    ],
    aliases: ["Mechsuit", "Mech"],
  },

  { name: "Projector", tags: [[Misc.Tool, Rarity.Epic, "projects an Echo to solve puzzles, Lahai-Roi's above all"]] },

  {
    name: "Ultrasonic Pulse Chip",
    tags: [
      [Misc.Tool, Rarity.Legendary, "a quest item that clears the mud of Whining Aix's Mire"],
    ],
  },

  { name: "Inscription Device", tags: [[Misc.Tool, Rarity.Wuwillion, "leaves Memos for other players"]] },

  // Synthesis and Cooking outputs off the 3.8 datamine (cookformula, specialcook, cookprocessed, synthesisformula),
  // names from its English text; ascension and Synthesis materials are MATERIALS's.
  {
    name: "Basic Revival Inhaler",
    tags: [[Misc.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Common]],
    aliases: ["Revival Inhaler"],
  },
  { name: "Premium Revival Inhaler", tags: [[Misc.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Common]] },
  {
    name: "Basic Nutrient Block",
    tags: [[Misc.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Common]],
    aliases: ["Nutrient Block"],
  },
  {
    name: "Basic Energy Bag",
    tags: [[Misc.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Common]],
    aliases: ["Energy Bag"],
  },
  { name: "Jinzhou Skewers", tags: [[Misc.Craftable, Rarity.Common], [CraftType.Dish, Rarity.Common]] },
  { name: "Wuthercake", tags: [[Misc.Craftable, Rarity.Common], [CraftType.Dish, Rarity.Common]] },
  { name: "Pizza Classica", tags: [[Misc.Craftable, Rarity.Common], [CraftType.Dish, Rarity.Common]] },

  { name: "Medium Revival Inhaler", tags: [[Misc.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Uncommon]] },
  {
    name: "Advanced Revival Inhaler",
    tags: [[Misc.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Uncommon]],
  },
  { name: "Premium Nutrient Block", tags: [[Misc.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Uncommon]] },
  { name: "Premium Energy Bag", tags: [[Misc.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Uncommon]] },
  { name: "Fusion Petrol", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.BuffItem, Rarity.Uncommon]] },
  { name: "Jinzhou Maocai", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  { name: "Poached Chicken", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  { name: "Loong Bun", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  { name: "Happiness Tea", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  { name: "Morri Pot", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  { name: "Crispy Squab", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  { name: "Yesterday in Jinzhou", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  { name: "Champion Hotpot", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  {
    name: "Sweet & Sour Pork",
    tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]],
    aliases: ["Sweet and Sour Pork"],
  },
  { name: "Liondance Companion", tags: [[Misc.Craftable, Rarity.Uncommon], [CraftType.Dish, Rarity.Uncommon]] },

  { name: "Medium Nutrient Block", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Medicine, Rarity.Rare]] },
  { name: "Advanced Nutrient Block", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Medicine, Rarity.Rare]] },
  { name: "Medium Energy Bag", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Medicine, Rarity.Rare]] },
  { name: "Advanced Energy Bag", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Medicine, Rarity.Rare]] },
  { name: "Havoc Petrol", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.BuffItem, Rarity.Rare]] },
  { name: "Spectro Petrol", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.BuffItem, Rarity.Rare]] },
  { name: "Aero Petrol", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.BuffItem, Rarity.Rare]] },
  { name: "Electro Petrol", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.BuffItem, Rarity.Rare]] },
  { name: "Glacio Petrol", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.BuffItem, Rarity.Rare]] },
  { name: "Trainer Solvent", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.BuffItem, Rarity.Rare]] },
  { name: "Stuffed Flatbread", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Angelica Tea", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Lotus Pastry", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Chili Sauce Tofu", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Aureate Fried Rice", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Triple-Scoop Ice Cream", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Perilla Salad", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Iced Perilla", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Milky Fish Soup", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Kudzu Congee", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Nuvola Pasta", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Daily Panini", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Food Ration Bar", tags: [[Misc.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },

  { name: "Fusion Resistance Spray", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Aero Resistance Spray", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Electro Resistance Spray", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Glacio Resistance Spray", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Spectro Resistance Spray", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Havoc Resistance Spray", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Supersonic Solvent", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "String Solvent", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Drummer Solvent", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Morale Tablets", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Refreshment Tea", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },
  { name: "Spicy Pulled Chicken", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },
  { name: "Candied Caltrops", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },
  { name: "Salted Milk Tea", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },
  { name: "Huanglong Omelette", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },
  { name: "Lahai-Roi Special Plant Milk", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },
  { name: "Midnight Wonder Cup Noodles", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },
  { name: "Jade Mushroom Soup", tags: [[Misc.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },

  {
    name: "Fusion Interference Potion",
    tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]],
  },
  {
    name: "Aero Interference Potion",
    tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]],
  },
  {
    name: "Electro Interference Potion",
    tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]],
  },
  {
    name: "Glacio Interference Potion",
    tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]],
  },
  {
    name: "Spectro Interference Potion",
    tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]],
  },
  {
    name: "Havoc Interference Potion",
    tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]],
  },
  { name: "Abyssal Solvent", tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]] },
  { name: "Harmony Tablets", tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]] },
  { name: "Passion Tablets", tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]] },
  { name: "Vigor Tablets", tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]] },
  { name: "Sonar Circuit", tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.Gadget, Rarity.Legendary]] },
  { name: "Tofu", tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.Processed, Rarity.Wuwillion]] },
  { name: "Hot Pot Base", tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.Processed, Rarity.Legendary]] },
  { name: "Shuyun Herbal Tea", tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.Dish, Rarity.Legendary]] },
  { name: "The David Martinez", tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.Dish, Rarity.Legendary]] },
  { name: "Immortal's Medley Tribute", tags: [[Misc.Craftable, Rarity.Legendary], [CraftType.Dish, Rarity.Legendary]] },

  { name: "Waypoint Module", tags: [[Misc.Craftable, Rarity.Wuwillion], [CraftType.Gadget, Rarity.Wuwillion]] },

  // Partners, each checked against an announcement or news (Inven Global, Famitsu, 4Gamer, Razer, pocketgamer.biz).
  {
    name: "Cyberpunk: Edgerunners",
    tags: [[Misc.Collab, Rarity.Common]],
    aliases: ["Cyberpunk", "Edgerunners"],
  },
  {
    name: "Persona",
    tags: [
      [Misc.Collab, Rarity.Common],
      [CosmeticType.BikeLivery, Rarity.Common],
    ],
    aliases: ["Persona 5", "Persona 3"],
  },
  {
    name: "Sonic the Hedgehog",
    tags: [
      [Misc.Collab, Rarity.Common],
      [CosmeticType.BikeLivery, Rarity.Common],
      [Misc.Cosmetic, Rarity.Rare],
    ],
    aliases: ["Sonic"],
  },
  {
    name: "Resident Evil",
    tags: [
      [Misc.Collab, Rarity.Common],
      [CosmeticType.BikeLivery, Rarity.Common],
      [Misc.Cosmetic, Rarity.Rare],
    ],
  },
  {
    name: "Angry Birds",
    tags: [
      [Misc.Collab, Rarity.Common],
      [CosmeticType.BikeLivery, Rarity.Common],
      [Misc.Cosmetic, Rarity.Rare],
    ],
  },

  { name: "Razer", tags: [[Misc.Collab, Rarity.Rare]] },
  {
    name: "KFC",
    tags: [[Misc.Collab, Rarity.Uncommon], [Country.Cn, Rarity.Uncommon]],
    aliases: ["Kentucky Fried Chicken"],
  },
  {
    name: "Muse Dash",
    tags: [
      [Misc.Collab, Rarity.Rare],
    ],
  },
  {
    name: "Haikyu!!",
    tags: [
      [Misc.Collab, Rarity.Rare],
      [CosmeticType.BikeLivery, Rarity.Uncommon],
    ],
    aliases: ["Haikyuu"],
  },
  {
    name: "Kaiju No. 8",
    tags: [
      [Misc.Collab, Rarity.Rare],
      [CosmeticType.BikeLivery, Rarity.Uncommon],
      [Misc.Cosmetic, Rarity.Rare],
    ],
  },

  { name: "RedMagic", tags: [[Misc.Collab, Rarity.Rare], [Country.Cn, Rarity.Rare]] },
  {
    name: "Pragmata",
    tags: [[Misc.Collab, Rarity.Rare], [CosmeticType.BikeLivery, Rarity.Rare],
      [Misc.Cosmetic, Rarity.Epic]],
  },
  {
    name: "Riders Republic",
    tags: [[Misc.Collab, Rarity.Rare], [CosmeticType.BikeLivery, Rarity.Rare],
      [Misc.Cosmetic, Rarity.Epic]],
  },
  { name: "Pizza Hut", tags: [[Misc.Collab, Rarity.Rare], [Country.Jp, Rarity.Rare]] },
  {
    name: "MOONDROP",
    tags: [
      [Misc.Collab, Rarity.Rare],
      [Country.Cn, Rarity.Rare],
      [Country.Jp, Rarity.Rare],
    ],
  },

  { name: "Domino's", tags: [[Misc.Collab, Rarity.Epic], [Country.Kr, Rarity.Epic]] },
  { name: "PIZZA-LA", tags: [[Misc.Collab, Rarity.Epic], [Country.Jp, Rarity.Epic]] },
  {
    name: "Samsung Galaxy",
    tags: [[Misc.Collab, Rarity.Epic], [Country.Kr, Rarity.Epic]],
    aliases: ["Samsung"],
  },
  { name: "MUSINSA", tags: [[Misc.Collab, Rarity.Epic], [Country.Kr, Rarity.Epic]] },

  {
    name: "Lotte Cinema",
    tags: [[Misc.Collab, Rarity.Legendary], [Country.Kr, Rarity.Legendary]],
    aliases: ["Lotte"],
  },

  {
    name: "Keihan Railway",
    tags: [[Misc.Collab, Rarity.Wuwillion], [Country.Jp, Rarity.Wuwillion]],
    aliases: ["Keihan", "Eizan Railway"],
  },

  // non-playable Resonators the story gives a Forte, Resonance ability or Tacet Mark (encore.moe's story
  // text), and the dead of Lily's train; Rosemary, Liam, Dhalifa and Nivora have no such line
  {
    name: "Mya",
    tags: [
      [Misc.Npc, Rarity.Rare],
      [CharacterTrait.NpcResonator, Rarity.Rare],
      [CharacterTrait.Dead, Rarity.Rare, "the Threnodian's failed Resonator"],
      [MapRegion.Rinascita, Rarity.Rare],
    ],
  },
  {
    name: "Cassandra",
    tags: [
      [Misc.Npc, Rarity.Rare],
      [CharacterTrait.NpcResonator, Rarity.Rare],
      [CharacterTrait.Dead, Rarity.Rare, "on Lily's train, of the Resonator War"],
    ],
  },
  {
    name: "Mingyan",
    tags: [
      [Misc.Npc, Rarity.Rare],
      [CharacterTrait.NpcResonator, Rarity.Rare, "the Arcane Artist"],
    ],
    aliases: ["Arcane Artist"],
  },
  {
    name: "Liam",
    tags: [
      [Misc.Npc, Rarity.Epic],
      [CharacterTrait.NpcResonator, Rarity.Epic],
      [CharacterTrait.Dead, Rarity.Epic, "on Lily's train, of the Resonator War"],
    ],
  },
  { name: "Arkyria", tags: [[Misc.Npc, Rarity.Epic], [CharacterTrait.NpcResonator, Rarity.Epic]] },
  {
    name: "Lady Flora",
    tags: [
      [Misc.Npc, Rarity.Epic],
      [CharacterTrait.NpcResonator, Rarity.Epic, "an Overclocked Resonator"],
    ],
    aliases: ["Flora"],
  },
  { name: "Yngvar", tags: [[Misc.Npc, Rarity.Epic], [CharacterTrait.NpcResonator, Rarity.Epic]] },
  {
    name: "C-MOSS",
    tags: [
      [Misc.Npc, Rarity.Legendary],
      [CharacterTrait.NpcResonator, Rarity.Legendary, "Forte: Memory Projector"],
      [MapRegion.Rinascita, Rarity.Legendary],
    ],
  },
  {
    name: "Suihe",
    tags: [
      [Misc.Npc, Rarity.Legendary],
      [CharacterTrait.NpcResonator, Rarity.Legendary, "Forte: wounds that close on their own"],
    ],
  },
  {
    name: "Sumika",
    tags: [
      [Misc.Npc, Rarity.Legendary],
      [CharacterTrait.NpcResonator, Rarity.Legendary, "Forte: forming ambers"],
    ],
  },
  { name: "Zahira", tags: [[Misc.Npc, Rarity.Legendary], [CharacterTrait.NpcResonator, Rarity.Legendary]] },
  {
    name: "Vantier",
    tags: [
      [Misc.Npc, Rarity.Legendary],
      [CharacterTrait.NpcResonator, Rarity.Legendary, "Forte: infusing her frequency into stickers"],
    ],
  },
  { name: "Shiyu", tags: [[Misc.Npc, Rarity.Legendary], [CharacterTrait.NpcResonator, Rarity.Legendary]] },
  { name: "Aeolus", tags: [[Misc.Npc, Rarity.Legendary], [CharacterTrait.NpcResonator, Rarity.Legendary]] },
  {
    name: "Lixian",
    tags: [
      [Misc.Npc, Rarity.Legendary],
      [CharacterTrait.NpcResonator, Rarity.Legendary, "a Startorch Synchronist"],
      [MapRegion.LahaiRoi, Rarity.Legendary],
    ],
  },
  { name: "Rosemary", tags: [[Misc.Npc, Rarity.Legendary], [CharacterTrait.NpcResonator, Rarity.Legendary]] },

  // Named non-playable story characters, ranked off main-story dialogue lines in the 3.8 datamine; a region only
  // where certain.
  { name: "Abby", tags: [[Misc.Npc, Rarity.Common]] },
  {
    name: "Grand Architect",
    tags: [
      [Misc.Npc, Rarity.Common],
      [Faction.TheFractsidus, Rarity.Common],
      [CharacterTrait.NpcResonator, Rarity.Common],
    ],
  },

  {
    name: "Cristoforo",
    tags: [
      [Misc.Npc, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Uncommon],
      [CharacterTrait.NpcResonator, Rarity.Rare],
    ],
  },
  {
    name: "Avidius",
    tags: [
      [Misc.Npc, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Uncommon],
      [CharacterTrait.NpcResonator, Rarity.Rare],
    ],
  },
  { name: "Chimera", tags: [[Misc.Npc, Rarity.Rare]] },
  { name: "Imperator", tags: [[Misc.Npc, Rarity.Rare], [MapRegion.Rinascita, Rarity.Uncommon]] },
  {
    name: "Dhalifa",
    tags: [
      [Misc.Npc, Rarity.Rare],
      [MapRegion.LahaiRoi, Rarity.Uncommon],
      [CharacterTrait.NpcResonator, Rarity.Epic],
    ],
  },
  {
    name: "Nivora",
    tags: [
      [Misc.Npc, Rarity.Rare],
      [MapRegion.LahaiRoi, Rarity.Uncommon],
      [CharacterTrait.NpcResonator, Rarity.Rare],
    ],
  },
  {
    name: "The Shaper",
    tags: [[Misc.Npc, Rarity.Rare], [MapRegion.LahaiRoi, Rarity.Uncommon]],
    aliases: ["Shaper", "Isander"],
  },
  { name: "Namipon", tags: [[Misc.Npc, Rarity.Rare]] },

  { name: "Ahab", tags: [[Misc.Npc, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Nestor", tags: [[Misc.Npc, Rarity.Rare]] },
  { name: "Gyokuro", tags: [[Misc.Npc, Rarity.Rare]] },
  { name: "Pascar", tags: [[Misc.Npc, Rarity.Rare]] },
  { name: "Priest Alessio", tags: [[Misc.Npc, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]], aliases: ["Alessio"] },
  { name: "Ms. Voss", tags: [[Misc.Npc, Rarity.Rare]], aliases: ["Voss"] },
  { name: "Sevi", tags: [[Misc.Npc, Rarity.Rare],
    [CharacterTrait.NpcResonator, Rarity.Epic]], aliases: ["Professor Sevi"] },
  { name: "N.A.N.A.", tags: [[Misc.Npc, Rarity.Rare]], aliases: ["NANA"] },
  { name: "Margherita", tags: [[Misc.Npc, Rarity.Rare]] },
  {
    name: "Fulmine",
    tags: [
      [Misc.Npc, Rarity.Rare],
      [CharacterTrait.NpcResonator, Rarity.Wuwillion, "Forte: Celluloid Chronicle"],
      [MapRegion.Rinascita, Rarity.Rare],
    ],
    aliases: ["Mr. Fulmine"],
  },
  { name: "Geshu Lin", tags: [[Misc.Npc, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Xinyi", tags: [[Misc.Npc, Rarity.Rare]] },
  { name: "Zhiyuan", tags: [[Misc.Npc, Rarity.Rare]] },
  { name: "Weining", tags: [[Misc.Npc, Rarity.Rare]] },
  { name: "Lenore", tags: [[Misc.Npc, Rarity.Rare]] },
  { name: "Liangyu", tags: [[Misc.Npc, Rarity.Rare]] },

  { name: "Starbuck", tags: [[Misc.Npc, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  // Startorch Academy's search AI, in its literature center
  {
    name: "I.R.I.S.",
    tags: [[Misc.Npc, Rarity.Epic], [MapRegion.LahaiRoi, Rarity.Epic]],
    aliases: ["IRIS", "I.R.I.S"],
  },
  { name: "Ishmael", tags: [[Misc.Npc, Rarity.Epic]] },
  { name: "Hadrian III", tags: [[Misc.Npc, Rarity.Epic]], aliases: ["Hadrian"] },
  { name: "Lillibet", tags: [[Misc.Npc, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Insula", tags: [[Misc.Npc, Rarity.Epic]] },
  { name: "Itzel", tags: [[Misc.Npc, Rarity.Epic]] },
  { name: "Bardolino", tags: [[Misc.Npc, Rarity.Epic]] },
  { name: "Shifan", tags: [[Misc.Npc, Rarity.Epic]] },
  { name: "Xiang-LEE", tags: [[Misc.Npc, Rarity.Epic]] },
  { name: "Mahn", tags: [[Misc.Npc, Rarity.Epic]] },
  { name: "Rakosan", tags: [[Misc.Npc, Rarity.Epic], [MapRegion.LahaiRoi, Rarity.Epic]] },
  { name: "Talkie", tags: [[Misc.Npc, Rarity.Epic], [MapRegion.LahaiRoi, Rarity.Epic]] },
  { name: "Warren", tags: [[Misc.Npc, Rarity.Epic], [MapRegion.LahaiRoi, Rarity.Epic]] },
  {
    name: "Grimm",
    tags: [
      [Misc.Npc, Rarity.Epic],
      [CharacterTrait.NpcResonator, Rarity.Rare],
      [CharacterTrait.Dead, Rarity.Rare, "on Lily's train, of the Resonator War"],
    ],
    aliases: ["Mr. Grimm"],
  },
  { name: "Arman", tags: [[Misc.Npc, Rarity.Epic], [MapRegion.LahaiRoi, Rarity.Epic]] },
  { name: "Muyu", tags: [[Misc.Npc, Rarity.Epic]] },
  { name: "Q-L1NG", tags: [[Misc.Npc, Rarity.Epic]] },
  { name: "Meta", tags: [[Misc.Npc, Rarity.Epic]] },

  { name: "Queequeg", tags: [[Misc.Npc, Rarity.Legendary], [MapRegion.Rinascita, Rarity.Legendary]] },
  {
    name: "Nyarla",
    tags: [
      [Misc.Npc, Rarity.Legendary],
      [CharacterTrait.NpcResonator, Rarity.Epic, "Forte: invisibility"],
    ],
    aliases: ["Madame Nyarla"],
  },
  { name: "Colleen", tags: [[Misc.Npc, Rarity.Legendary], [MapRegion.Rinascita, Rarity.Legendary]] },
  { name: "Aldric", tags: [[Misc.Npc, Rarity.Legendary]] },
  { name: "Capollo", tags: [[Misc.Npc, Rarity.Legendary], [MapRegion.Rinascita, Rarity.Legendary]] },
  { name: "Uncle Fu", tags: [[Misc.Npc, Rarity.Legendary]] },
  { name: "Beatrice", tags: [[Misc.Npc, Rarity.Legendary], [MapRegion.TheBlackShores, Rarity.Legendary]] },
  { name: "Monica", tags: [[Misc.Npc, Rarity.Legendary], [MapRegion.TheBlackShores, Rarity.Legendary]] },
  { name: "KU-Key", tags: [[Misc.Npc, Rarity.Legendary]] },
  { name: "Valentina", tags: [[Misc.Npc, Rarity.Legendary], [MapRegion.TheBlackShores, Rarity.Legendary]] },
  { name: "Platya", tags: [[Misc.Npc, Rarity.Legendary]] },
  { name: "Fillet Fairmaiden", tags: [[Misc.Npc, Rarity.Legendary]] },
  { name: "King Auto", tags: [[Misc.Npc, Rarity.Legendary]] },
  { name: "Minna", tags: [[Misc.Npc, Rarity.Legendary], [MapRegion.LahaiRoi, Rarity.Legendary]] },
  { name: "Mayo", tags: [[Misc.Npc, Rarity.Legendary]] },
  { name: "Lenie", tags: [[Misc.Npc, Rarity.Legendary], [MapRegion.LahaiRoi, Rarity.Legendary]] },
  { name: "Jadie", tags: [[Misc.Npc, Rarity.Legendary]] },
  { name: "Maja", tags: [[Misc.Npc, Rarity.Legendary]] },
  { name: "Professor Sakya", tags: [[Misc.Npc, Rarity.Legendary]], aliases: ["Sakya"] },

  { name: "Maji", tags: [[Misc.Npc, Rarity.Wuwillion], [MapRegion.Huanglong, Rarity.Wuwillion]] },
];
