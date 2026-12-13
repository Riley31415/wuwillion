import type { Answer } from "../answer.js";
import { CharacterTrait, CollabType, CosmeticType, Country, CraftType, Endgame, Kind, MapRegion, MatrixVersion, Misc, Rarity, Source, Version } from "../tags.js";

export const TOPICS: Answer[] = [
  // questions whose answers are not resonators or gear: researched lists, a rarity on each tag
  // Source: 3.8.0 release datamine (github Arikatsu/WutheringWaves_Data: BinData/area/area.json + en MultiText titles),
  // cross-checked with the encore.moe map list; nations from Country_*_Title, map layers from State_*_Title.
  { name: "Huanglong", tags: [[Kind.Place, Rarity.Common]] },
  { name: "Rinascita", tags: [[Kind.Place, Rarity.Common]] },
  { name: "Roya Frostlands", tags: [[Kind.Place, Rarity.Common]], aliases: ["Roya"] },
  { name: "Lahai-Roi", tags: [[Kind.Place, Rarity.Common], [MapRegion.RoyaFrostlands, Rarity.Common]] },
  { name: "The Black Shores", tags: [[Kind.Place, Rarity.Common]] },
  { name: "Jinzhou", tags: [[Kind.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Common]] },
  { name: "Ragunna", tags: [[Kind.Place, Rarity.Common], [MapRegion.Rinascita, Rarity.Common]] },
  { name: "Septimont", tags: [[Kind.Place, Rarity.Common], [MapRegion.Rinascita, Rarity.Common]] },

  { name: "Central Plains", tags: [[Kind.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Desorock Highland", tags: [[Kind.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Dim Forest", tags: [[Kind.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Gorges of Spirits", tags: [[Kind.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  {
    name: "Port City of Guixu",
    tags: [[Kind.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]],
    aliases: ["Guixu"],
  },
  {
    name: "Tiger's Maw",
    tags: [[Kind.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]],
    aliases: ["Hukou"],
  },
  { name: "Whining Aix's Mire", tags: [[Kind.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Wuming Bay", tags: [[Kind.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Norfall Barrens", tags: [[Kind.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Mt. Firmament", tags: [[Kind.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Mengzhou", tags: [[Kind.Place, Rarity.Common], [MapRegion.Huanglong, Rarity.Uncommon]] },
  { name: "Tethys' Deep", tags: [[Kind.Place, Rarity.Rare], [MapRegion.TheBlackShores, Rarity.Uncommon]] },
  { name: "Ragunna City", tags: [[Kind.Place, Rarity.Common], [MapRegion.Rinascita, Rarity.Uncommon]] },
  { name: "Avinoleum", tags: [[Kind.Place, Rarity.Common], [MapRegion.Rinascita, Rarity.Uncommon]] },
  { name: "Vault Underground", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Uncommon]] },
  {
    name: "Fabricatorium of the Deep",
    tags: [[Kind.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Uncommon]],
    aliases: ["Fabricatorium"],
  },
  {
    name: "Riccioli Islands",
    tags: [[Kind.Place, Rarity.Common], [MapRegion.Rinascita, Rarity.Uncommon]],
    aliases: ["Riccioli"],
  },
  { name: "Sanguis Plateaus", tags: [[Kind.Place, Rarity.Common], [MapRegion.Rinascita, Rarity.Uncommon]] },
  {
    name: "Startorch Academy",
    tags: [[Kind.Place, Rarity.Uncommon], [MapRegion.RoyaFrostlands, Rarity.Uncommon],
      [Kind.Organization, Rarity.Common]],
    aliases: ["Startorch"],
  },
  { name: "Dimmr Plains", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Uncommon]] },
  { name: "Xuanfang Hold", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Uncommon]] },
  // 4.0's region, announced (Nov 18 2026) as its story's setting
  { name: "New Federation", tags: [[Kind.Place, Rarity.Rare]] },
  {
    name: "Ashinohara",
    tags: [[Kind.Place, Rarity.Rare, "Hiyuki and Chisa's homeland"]],
  },

  { name: "Tethys Hub", tags: [[Kind.Place, Rarity.Rare], [MapRegion.TheBlackShores, Rarity.Rare]] },
  { name: "Black Shores Archipelago", tags: [[Kind.Place, Rarity.Rare], [MapRegion.TheBlackShores, Rarity.Rare]] },
  { name: "Simulacrum Nexus of Mengzhou", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Western Fang Peaks", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Southern Yuan Hills", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Eastern Xuan Peaks", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Chronorift Metropolis", tags: [[Kind.Place, Rarity.Rare]] },
  { name: "Honami City", tags: [[Kind.Place, Rarity.Rare], [MapRegion.ChronoriftMetropolis, Rarity.Rare]] },
  { name: "Beohr Waters", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Fagaceae Peninsula", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Thessaleo Fells", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Nimbus Sanctum", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Penitent's End", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Hallowed Reach", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Whisperwind Haven", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Averardo Vault", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Starward Riseway", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Fangspire Chasm", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Bjartr Woods", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Stagnant Run", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Rebirth Uplands", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Etching Plains", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Mawburrow Desert", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Giant's Gaze", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Frostlands Surface", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Frostlands Transit Port", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Mount Gjallar", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Starblind Crashsite", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Upphaf Forest Ruins", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Tidelost Forest", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Polar Research Outpost", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Solisia Landing", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Sealed Fissure", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Silent Crag", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Dimmr Deep", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  // 4.0's first map, as announced (Noisy Pixel, Dec 11)
  { name: "Sierra Buffalo", tags: [[Kind.Place, Rarity.Rare], [MapRegion.TheNewFederation, Rarity.Rare]] },
  {
    name: "Tower of Adversity",
    tags: [[Kind.Place, Rarity.Rare], [Kind.GameMode, Rarity.Common], [MapRegion.Huanglong, Rarity.Rare]],
    aliases: ["TOA"],
  },
  { name: "Gubei Pass", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Camp Overwatch", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Fogveil Pagoda", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  {
    name: "Spacetrek Collective",
    tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare], [Kind.Organization, Rarity.Rare]],
  },
  { name: "Solisylum", tags: [[Kind.Place, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Rare]] },
  { name: "Egla Town", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Capitoline Hill", tags: [[Kind.Place, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  {
    name: "Chongzhou",
    tags: [[Kind.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]],
  },
  {
    name: "Yuezhou",
    tags: [[Kind.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]],
  },
  { name: "Solaris-3", tags: [[Kind.Place, Rarity.Rare, "the planet itself"]], aliases: ["Solaris"] },
  {
    name: "Land of Xuanfang",
    tags: [[Kind.Place, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]],
  },

  { name: "Bell-Borne Ravine", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Clouded Cliffs", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Qichi Village", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Xiehua Village", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Taoyuan Vale", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Misty Coast", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Sea of Flames", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Nostalgia Isle", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Tiger's Maw Mine", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Port Gunchao", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Hongzhen", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Tianqu Tree", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Huizhen Plaza", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Xuanfang Square", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Xuanfang Huaxu Academy", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Gate of Xuanfang", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Xianling Village", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Thousandfold Foundry", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  { name: "Eidoscope", tags: [[Kind.Place, Rarity.Epic], [MapRegion.TheBlackShores, Rarity.Epic]] },
  { name: "Haven of Sprouts", tags: [[Kind.Place, Rarity.Epic], [MapRegion.TheBlackShores, Rarity.Epic]] },
  { name: "TD Observatory", tags: [[Kind.Place, Rarity.Epic], [MapRegion.TheBlackShores, Rarity.Epic]] },
  {
    name: "Montelli Quarter",
    tags: [[Kind.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]],
    aliases: ["Montelli"],
  },
  {
    name: "Order of the Deep",
    tags: [[Kind.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic], [Kind.Organization, Rarity.Common]],
  },
  { name: "Silver Moon Grove", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Polyphemos Windmills", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Oakheart Highcourt", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Porto-Veno Castle", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Atrium of Reflections", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Port of Riccioli", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Helm Village", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Drake's Island", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Titanbone Expanse", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Mournfell Canyon", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Hunter's Den", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Maroonwood", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Murmurstown", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Sundermere", tags: [[Kind.Place, Rarity.Epic], [MapRegion.RoyaFrostlands, Rarity.Epic]] },
  { name: "Exospine Barrows", tags: [[Kind.Place, Rarity.Epic], [MapRegion.RoyaFrostlands, Rarity.Epic]] },
  { name: "Haldarheim", tags: [[Kind.Place, Rarity.Epic], [MapRegion.RoyaFrostlands, Rarity.Epic]] },
  { name: "Spacetrek Observatory", tags: [[Kind.Place, Rarity.Epic], [MapRegion.RoyaFrostlands, Rarity.Epic]] },
  { name: "Roya Icebreak Port", tags: [[Kind.Place, Rarity.Epic], [MapRegion.RoyaFrostlands, Rarity.Epic]] },
  { name: "SkyArk Space Station", tags: [[Kind.Place, Rarity.Epic], [MapRegion.RoyaFrostlands, Rarity.Epic]] },
  { name: "Ginnungamere", tags: [[Kind.Place, Rarity.Epic], [MapRegion.RoyaFrostlands, Rarity.Epic]] },
  { name: "Heartscape Labyrinth", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  {
    name: "Federated Cities",
    tags: [[Kind.Place, Rarity.Epic, "Lily's homeland"]],
  },
  {
    name: "Night City",
    tags: [[Kind.Place, Rarity.Epic, "Cyberpunk: Edgerunners"]],
  },
  {
    name: "Lawless Zone",
    tags: [[Kind.Place, Rarity.Epic], [MapRegion.TheNewFederation, Rarity.Epic]],
  },
  {
    name: "Yuan Fortress",
    tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]],
  },
  { name: "Huating", tags: [[Kind.Place, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]] },
  {
    name: "Court of Savantae",
    tags: [
      [Kind.Place, Rarity.Epic],
      [MapRegion.Huanglong, Rarity.Epic],
      [Kind.Organization, Rarity.Legendary],
    ],
    aliases: ["Savantae"],
  },

  { name: "Minos Sewers", tags: [[Kind.Place, Rarity.Legendary], [MapRegion.Rinascita, Rarity.Legendary]] },
  { name: "Changzhuang", tags: [[Kind.Place, Rarity.Legendary], [MapRegion.Huanglong, Rarity.Legendary]] },
  {
    name: "Petalfall Village",
    tags: [[Kind.Place, Rarity.Legendary, "Camellya's village as Lady Flora"]],
  },
  { name: "Caidong Peak", tags: [[Kind.Place, Rarity.Legendary], [MapRegion.Huanglong, Rarity.Legendary]] },
  { name: "Cliffside Harbor", tags: [[Kind.Place, Rarity.Legendary, "lore: Lupa voice line"]] },
  {
    name: "Jinmen Pass",
    tags: [[Kind.Place, Rarity.Legendary], [MapRegion.Huanglong, Rarity.Legendary]],
  },

  { name: "Mingting", tags: [[Kind.Place, Rarity.Wuwillion], [MapRegion.Huanglong, Rarity.Wuwillion]] },

  // encore.moe's live currency, Convene and shop items (region, mode and fishing shops; one-off events left out);
  // Waveplates spend like one
  { name: "Astrite", tags: [[Kind.Currency, Rarity.Common]] },
  { name: "Lunite", tags: [[Kind.Currency, Rarity.Common]] },
  { name: "Shell Credit", tags: [[Kind.Currency, Rarity.Common]] },

  { name: "Radiant Tide", tags: [[Kind.Currency, Rarity.Common], [Source.Convene, Rarity.Uncommon]] },
  { name: "Lustrous Tide", tags: [[Kind.Currency, Rarity.Common], [Source.Convene, Rarity.Uncommon]] },
  { name: "Forging Tide", tags: [[Kind.Currency, Rarity.Rare], [Source.Convene, Rarity.Uncommon]] },
  { name: "Afterglow Coral", tags: [[Kind.Currency, Rarity.Uncommon], [Source.ConveneExchange, Rarity.Uncommon]] },
  { name: "Oscillated Coral", tags: [[Kind.Currency, Rarity.Common], [Source.ConveneExchange, Rarity.Uncommon]] },

  { name: "Illusive Coral", tags: [[Kind.Currency, Rarity.Rare], [Source.ConveneExchange, Rarity.Rare]] },
  { name: "Hazard Record", tags: [[Kind.Currency, Rarity.Rare], [Endgame.TowerOfAdversity, Rarity.Rare]] },
  { name: "Data Set", tags: [[Kind.Currency, Rarity.Rare], [Endgame.TacticalHologram, Rarity.Rare]] },
  { name: "Wood-textured Shard", tags: [[Kind.Currency, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Monnaie", tags: [[Kind.Currency, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },

  { name: "Dreamcatcher Tide", tags: [[Kind.Currency, Rarity.Epic], [Source.Convene, Rarity.Epic]] },
  { name: "Shadowforge Tide", tags: [[Kind.Currency, Rarity.Epic], [Source.Convene, Rarity.Epic]] },
  { name: "Voucher of Reciprocal Tides", tags: [[Kind.Currency, Rarity.Epic], [Source.Convene, Rarity.Epic]] },
  { name: "Module", tags: [[Kind.Currency, Rarity.Epic], [MapRegion.RoyaFrostlands, Rarity.Epic]] },
  { name: "Encrypted Data", tags: [[Kind.Currency, Rarity.Epic], [MatrixVersion.Endstate, Rarity.Epic]] },
  { name: "Token of Radiance", tags: [[Kind.Currency, Rarity.Epic, "Peaks of Prestige"]] },
  { name: "Trial Coin", tags: [[Kind.Currency, Rarity.Epic, "Tactical Hologram: Phantom Pain"]] },
  { name: "Waveplate", tags: [[Kind.Currency, Rarity.Epic, "stamina"]] },

  { name: "Synchro Coin", tags: [[Kind.Currency, Rarity.Legendary, "Simulation Training"]] },
  { name: "Sparring Coin", tags: [[Kind.Currency, Rarity.Legendary, "the Skyworks"]] },
  { name: "Nightmarket Token", tags: [[Kind.Currency, Rarity.Legendary, "the Gilded Nightmarket"]] },
  { name: "Nameless Coin", tags: [[Kind.Currency, Rarity.Legendary], [Source.Fishing, Rarity.Legendary]] },
  { name: "Stardock Voucher", tags: [[Kind.Currency, Rarity.Legendary, "the Stardock Market"]] },

  { name: "Riccioli Fishery Coin", tags: [[Kind.Currency, Rarity.Wuwillion], [Source.Fishing, Rarity.Wuwillion]] },

  // the permanent modes (prydwen, bluestacks, game8 guides; mode shops in encore.moe's items); events left out
  { name: "Whimpering Wastes", tags: [[Kind.GameMode, Rarity.Common]] },
  {
    name: "Illusive Realm",
    tags: [[Kind.GameMode, Rarity.Common], [Misc.Waveplates, Rarity.Rare, "Thousand Gateways' Remnant Crystal"]],
  },

  { name: "Depths of Illusive Realm", tags: [[Kind.GameMode, Rarity.Rare]] },
  { name: "Endstate Matrix", tags: [[Kind.GameMode, Rarity.Rare]], aliases: ["Doubled Pawns Matrix"] },

  {
    name: "Boss Challenge",
    tags: [
      [Kind.GameMode, Rarity.Rare],
      [Misc.Waveplates, Rarity.Common, "60 Waveplates: Overlord and Calamity bosses' ascension materials"],
    ],
    aliases: ["Bosses", "World Boss", "Field Boss", "Overlord Boss", "Boss Fights"],
  },
  {
    name: "Tacet Field",
    tags: [
      [Kind.GameMode, Rarity.Rare],
      [Misc.Waveplates, Rarity.Common, "60 Waveplates: Echoes, Tuners, Sealed Tubes"],
    ],
    aliases: ["Tacet Field Cleanup", "Tacet Fields", "Tacet Suppression"],
  },
  {
    name: "Forgery Challenge",
    tags: [
      [Kind.GameMode, Rarity.Rare],
      [Misc.Waveplates, Rarity.Common, "40 Waveplates: weapon and skill materials"],
    ],
    aliases: ["Forgery", "Forgeries", "Forgery Challenges", "Forgery Domain"],
  },
  { name: "Peaks of Prestige", tags: [[Kind.GameMode, Rarity.Rare, "card duels"]] },
  { name: "Tactical Hologram: Calamity", tags: [[Kind.GameMode, Rarity.Rare]] },

  { name: "Tactical Hologram: Phantom Pain", tags: [[Kind.GameMode, Rarity.Epic]] },
  {
    name: "Weekly Challenge",
    tags: [[Kind.GameMode, Rarity.Epic], [Misc.Waveplates, Rarity.Uncommon, "60 Waveplates, 3 claims a week"]],
    aliases: ["Weekly Boss", "Weekly Bosses", "Weeklies"],
  },
  { name: "Nightmare Nest", tags: [[Kind.GameMode, Rarity.Epic]], aliases: ["Nightmare Field"] },
  { name: "Fishing", tags: [[Kind.GameMode, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },

  { name: "Tacet Discord Nest", tags: [[Kind.GameMode, Rarity.Legendary], [Version.V3_x, Rarity.Legendary]] },

  {
    name: "Simulation Training",
    tags: [
      [Kind.GameMode, Rarity.Wuwillion],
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
      [Kind.Tool, Rarity.Common, "pulls you to grapple points; from the first quest, First Resonance"],
    ],
    aliases: ["Grappling Hook"],
  },
  { name: "Sensor", tags: [[Kind.Tool, Rarity.Common, "scans for clues and hidden objects; from First Resonance"]] },
  { name: "Levitator", tags: [[Kind.Tool, Rarity.Common, "lifts and moves objects; from First Resonance"]] },

  {
    name: "Glider",
    tags: [
      [Kind.Cosmetic, Rarity.Common],
      [Kind.Tool, Rarity.Common, "glides down from heights; from the Prologue"],
    ],
    aliases: ["Glide", "Gliders", "Glider Skin", "Glider Skins"],
  },
  {
    name: "Lootmapper",
    tags: [
      [Kind.Tool, Rarity.Common, "finds Supply Chests and Tidal Heritage; a permit per region"],
    ],
  },
  {
    name: "Casket Sonar",
    tags: [
      [Kind.Tool, Rarity.Rare, "finds Sonance Caskets; a permit per region, Sonar Circuits to recharge"],
    ],
  },
  { name: "Camera", tags: [[Kind.Tool, Rarity.Uncommon, "photo mode"]] },

  {
    name: "Expedition Motorbike",
    tags: [
      [Kind.Tool, Rarity.Rare, "a vehicle"], [Version.V3_0, Rarity.Rare],
    ],
    aliases: ["Motorbike"],
  },
  {
    name: "Flight",
    tags: [
      [Kind.Tool, Rarity.Rare, "flying"], [Version.V2_0, Rarity.Rare], [Version.V2_6, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [MapRegion.Huanglong, Rarity.Rare],
      [MapRegion.TheBlackShores, Rarity.Rare],
    ],
  },
  { name: "Waypoint", tags: [[Kind.Tool, Rarity.Rare, "a Resonance Beacon you place yourself; costs a core module"]] },
  // 4.0's free mech for land, sea and air, as announced
  {
    name: "Strider Mechsuit",
    tags: [
      [Kind.Tool, Rarity.Rare, "a mech for land, sea and air"],
      [Version.V4_0, Rarity.Rare],
      [MapRegion.TheNewFederation, Rarity.Rare],
    ],
    aliases: ["Mechsuit", "Mech"],
  },

  { name: "Projector", tags: [[Kind.Tool, Rarity.Epic, "projects an Echo to solve puzzles, Lahai-Roi's above all"]] },

  {
    name: "Ultrasonic Pulse Chip",
    tags: [
      [Kind.Tool, Rarity.Legendary, "a quest item that clears the mud of Whining Aix's Mire"],
    ],
  },

  { name: "Inscription Device", tags: [[Kind.Tool, Rarity.Wuwillion, "leaves Memos for other players"]] },

  // Synthesis and Cooking outputs off the 3.8 datamine (cookformula, specialcook, cookprocessed, synthesisformula),
  // names from its English text; ascension and Synthesis materials are MATERIALS's.
  {
    name: "Basic Revival Inhaler",
    tags: [[Kind.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Common]],
    aliases: ["Revival Inhaler"],
  },
  { name: "Premium Revival Inhaler", tags: [[Kind.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Common]] },
  {
    name: "Basic Nutrient Block",
    tags: [[Kind.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Common]],
    aliases: ["Nutrient Block"],
  },
  {
    name: "Basic Energy Bag",
    tags: [[Kind.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Common]],
    aliases: ["Energy Bag"],
  },
  { name: "Jinzhou Skewers", tags: [[Kind.Craftable, Rarity.Common], [CraftType.Dish, Rarity.Common]] },
  { name: "Wuthercake", tags: [[Kind.Craftable, Rarity.Common], [CraftType.Dish, Rarity.Common]] },
  { name: "Pizza Classica", tags: [[Kind.Craftable, Rarity.Common], [CraftType.Dish, Rarity.Common]] },

  { name: "Medium Revival Inhaler", tags: [[Kind.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Uncommon]] },
  {
    name: "Advanced Revival Inhaler",
    tags: [[Kind.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Uncommon]],
  },
  { name: "Premium Nutrient Block", tags: [[Kind.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Uncommon]] },
  { name: "Premium Energy Bag", tags: [[Kind.Craftable, Rarity.Common], [CraftType.Medicine, Rarity.Uncommon]] },
  { name: "Fusion Petrol", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.BuffItem, Rarity.Uncommon]] },
  { name: "Jinzhou Maocai", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  { name: "Poached Chicken", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  { name: "Loong Bun", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  { name: "Happiness Tea", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  { name: "Morri Pot", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  { name: "Crispy Squab", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  { name: "Yesterday in Jinzhou", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  { name: "Champion Hotpot", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]] },
  {
    name: "Sweet & Sour Pork",
    tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Uncommon]],
    aliases: ["Sweet and Sour Pork"],
  },
  { name: "Liondance Companion", tags: [[Kind.Craftable, Rarity.Uncommon], [CraftType.Dish, Rarity.Uncommon]] },

  { name: "Medium Nutrient Block", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Medicine, Rarity.Rare]] },
  { name: "Advanced Nutrient Block", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Medicine, Rarity.Rare]] },
  { name: "Medium Energy Bag", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Medicine, Rarity.Rare]] },
  { name: "Advanced Energy Bag", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Medicine, Rarity.Rare]] },
  { name: "Havoc Petrol", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.BuffItem, Rarity.Rare]] },
  { name: "Spectro Petrol", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.BuffItem, Rarity.Rare]] },
  { name: "Aero Petrol", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.BuffItem, Rarity.Rare]] },
  { name: "Electro Petrol", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.BuffItem, Rarity.Rare]] },
  { name: "Glacio Petrol", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.BuffItem, Rarity.Rare]] },
  { name: "Trainer Solvent", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.BuffItem, Rarity.Rare]] },
  { name: "Stuffed Flatbread", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Angelica Tea", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Lotus Pastry", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Chili Sauce Tofu", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Aureate Fried Rice", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Triple-Scoop Ice Cream", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Perilla Salad", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Iced Perilla", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Milky Fish Soup", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Kudzu Congee", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Nuvola Pasta", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Daily Panini", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },
  { name: "Food Ration Bar", tags: [[Kind.Craftable, Rarity.Rare], [CraftType.Dish, Rarity.Rare]] },

  { name: "Fusion Resistance Spray", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Aero Resistance Spray", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Electro Resistance Spray", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Glacio Resistance Spray", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Spectro Resistance Spray", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Havoc Resistance Spray", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Supersonic Solvent", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "String Solvent", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Drummer Solvent", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Morale Tablets", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.BuffItem, Rarity.Epic]] },
  { name: "Refreshment Tea", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },
  { name: "Spicy Pulled Chicken", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },
  { name: "Candied Caltrops", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },
  { name: "Salted Milk Tea", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },
  { name: "Huanglong Omelette", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },
  { name: "Lahai-Roi Special Plant Milk", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },
  { name: "Midnight Wonder Cup Noodles", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },
  { name: "Jade Mushroom Soup", tags: [[Kind.Craftable, Rarity.Epic], [CraftType.Dish, Rarity.Epic]] },

  {
    name: "Fusion Interference Potion",
    tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]],
  },
  {
    name: "Aero Interference Potion",
    tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]],
  },
  {
    name: "Electro Interference Potion",
    tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]],
  },
  {
    name: "Glacio Interference Potion",
    tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]],
  },
  {
    name: "Spectro Interference Potion",
    tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]],
  },
  {
    name: "Havoc Interference Potion",
    tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]],
  },
  { name: "Abyssal Solvent", tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]] },
  { name: "Harmony Tablets", tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]] },
  { name: "Passion Tablets", tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]] },
  { name: "Vigor Tablets", tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.BuffItem, Rarity.Legendary]] },
  { name: "Sonar Circuit", tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.Gadget, Rarity.Legendary]] },
  { name: "Tofu", tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.Processed, Rarity.Wuwillion]] },
  { name: "Hot Pot Base", tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.Processed, Rarity.Legendary]] },
  { name: "Shuyun Herbal Tea", tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.Dish, Rarity.Legendary]] },
  { name: "The David Martinez", tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.Dish, Rarity.Legendary]] },
  { name: "Immortal's Medley Tribute", tags: [[Kind.Craftable, Rarity.Legendary], [CraftType.Dish, Rarity.Legendary]] },

  { name: "Waypoint Module", tags: [[Kind.Craftable, Rarity.Wuwillion], [CraftType.Gadget, Rarity.Wuwillion]] },

  // Partners, each checked against an announcement or news (Inven Global, Famitsu, 4Gamer, Razer, pocketgamer.biz).
  {
    name: "Cyberpunk: Edgerunners",
    tags: [[Kind.Collab, Rarity.Common], [CollabType.AnimeCrossover, Rarity.Common]],
    aliases: ["Cyberpunk", "Edgerunners"],
  },
  {
    name: "Persona",
    tags: [
      [Kind.Collab, Rarity.Common],
      [CollabType.GameCrossover, Rarity.Common],
      [CosmeticType.BikeLivery, Rarity.Common],
    ],
    aliases: ["Persona 5", "Persona 3"],
  },
  {
    name: "Sonic the Hedgehog",
    tags: [
      [Kind.Collab, Rarity.Common],
      [CollabType.GameCrossover, Rarity.Common],
      [CosmeticType.BikeLivery, Rarity.Common],
      [Kind.Cosmetic, Rarity.Rare],
    ],
    aliases: ["Sonic"],
  },
  {
    name: "Resident Evil",
    tags: [
      [Kind.Collab, Rarity.Common],
      [CollabType.GameCrossover, Rarity.Common],
      [CosmeticType.BikeLivery, Rarity.Common],
      [Kind.Cosmetic, Rarity.Rare],
    ],
  },
  {
    name: "Angry Birds",
    tags: [
      [Kind.Collab, Rarity.Common],
      [CollabType.GameCrossover, Rarity.Common],
      [CosmeticType.BikeLivery, Rarity.Common],
      [Kind.Cosmetic, Rarity.Rare],
    ],
  },

  { name: "Razer", tags: [[Kind.Collab, Rarity.Rare], [CollabType.Peripherals, Rarity.Uncommon]] },
  {
    name: "KFC",
    tags: [[Kind.Collab, Rarity.Uncommon], [CollabType.Food, Rarity.Uncommon], [Country.Cn, Rarity.Uncommon]],
    aliases: ["Kentucky Fried Chicken"],
  },
  {
    name: "Muse Dash",
    tags: [
      [Kind.Collab, Rarity.Rare],
      [CollabType.GameCrossover, Rarity.Uncommon],
      [CollabType.Music, Rarity.Uncommon],
    ],
  },
  {
    name: "Haikyu!!",
    tags: [
      [Kind.Collab, Rarity.Rare],
      [CollabType.AnimeCrossover, Rarity.Uncommon],
      [CosmeticType.BikeLivery, Rarity.Uncommon],
    ],
    aliases: ["Haikyuu"],
  },
  {
    name: "Kaiju No. 8",
    tags: [
      [Kind.Collab, Rarity.Rare],
      [CollabType.AnimeCrossover, Rarity.Uncommon],
      [CosmeticType.BikeLivery, Rarity.Uncommon],
      [Kind.Cosmetic, Rarity.Rare],
    ],
  },

  { name: "RedMagic", tags: [[Kind.Collab, Rarity.Rare], [CollabType.Phones, Rarity.Rare], [Country.Cn, Rarity.Rare]] },
  {
    name: "Pragmata",
    tags: [[Kind.Collab, Rarity.Rare], [CollabType.GameCrossover, Rarity.Rare], [CosmeticType.BikeLivery, Rarity.Rare],
      [Kind.Cosmetic, Rarity.Epic]],
  },
  {
    name: "Riders Republic",
    tags: [[Kind.Collab, Rarity.Rare], [CollabType.GameCrossover, Rarity.Rare], [CosmeticType.BikeLivery, Rarity.Rare],
      [Kind.Cosmetic, Rarity.Epic]],
  },
  { name: "Pizza Hut", tags: [[Kind.Collab, Rarity.Rare], [CollabType.Food, Rarity.Rare], [Country.Jp, Rarity.Rare]] },
  {
    name: "MOONDROP",
    tags: [
      [Kind.Collab, Rarity.Rare],
      [CollabType.Earphones, Rarity.Rare],
      [Country.Cn, Rarity.Rare],
      [Country.Jp, Rarity.Rare],
    ],
  },

  { name: "Domino's", tags: [[Kind.Collab, Rarity.Epic], [CollabType.Food, Rarity.Epic], [Country.Kr, Rarity.Epic]] },
  { name: "PIZZA-LA", tags: [[Kind.Collab, Rarity.Epic], [CollabType.Food, Rarity.Epic], [Country.Jp, Rarity.Epic]] },
  {
    name: "Samsung Galaxy",
    tags: [[Kind.Collab, Rarity.Epic], [CollabType.Phones, Rarity.Epic], [Country.Kr, Rarity.Epic]],
    aliases: ["Samsung"],
  },
  { name: "MUSINSA", tags: [[Kind.Collab, Rarity.Epic], [CollabType.Fashion, Rarity.Epic], [Country.Kr, Rarity.Epic]] },

  {
    name: "Lotte Cinema",
    tags: [[Kind.Collab, Rarity.Legendary], [CollabType.Cinema, Rarity.Legendary], [Country.Kr, Rarity.Legendary]],
    aliases: ["Lotte"],
  },

  {
    name: "Keihan Railway",
    tags: [[Kind.Collab, Rarity.Wuwillion], [CollabType.Trains, Rarity.Wuwillion], [Country.Jp, Rarity.Wuwillion]],
    aliases: ["Keihan", "Eizan Railway"],
  },

  // non-playable Resonators the story gives a Forte, Resonance ability or Tacet Mark (encore.moe's story
  // text), and the dead of Lily's train; Rosemary, Liam, Dhalifa and Nivora have no such line
  {
    name: "Mya",
    tags: [
      [Kind.Npc, Rarity.Rare],
      [CharacterTrait.NpcResonator, Rarity.Rare],
      [CharacterTrait.Dead, Rarity.Rare, "the Threnodian's failed Resonator"],
      [MapRegion.Rinascita, Rarity.Rare],
    ],
  },
  {
    name: "Cassandra",
    tags: [
      [Kind.Npc, Rarity.Rare],
      [CharacterTrait.NpcResonator, Rarity.Rare],
      [CharacterTrait.Dead, Rarity.Rare, "on Lily's train, of the Resonator War"],
    ],
  },
  {
    name: "Mingyan",
    tags: [
      [Kind.Npc, Rarity.Rare],
      [CharacterTrait.NpcResonator, Rarity.Rare, "the Arcane Artist"],
    ],
    aliases: ["Arcane Artist"],
  },
  {
    name: "Liam",
    tags: [
      [Kind.Npc, Rarity.Epic],
      [CharacterTrait.NpcResonator, Rarity.Epic],
      [CharacterTrait.Dead, Rarity.Epic, "on Lily's train, of the Resonator War"],
    ],
  },
  { name: "Arkyria", tags: [[Kind.Npc, Rarity.Epic], [CharacterTrait.NpcResonator, Rarity.Epic]] },
  {
    name: "Lady Flora",
    tags: [
      [Kind.Npc, Rarity.Epic],
      [CharacterTrait.NpcResonator, Rarity.Epic, "an Overclocked Resonator"],
    ],
    aliases: ["Flora"],
  },
  { name: "Yngvar", tags: [[Kind.Npc, Rarity.Epic], [CharacterTrait.NpcResonator, Rarity.Epic]] },
  {
    name: "C-MOSS",
    tags: [
      [Kind.Npc, Rarity.Legendary],
      [CharacterTrait.NpcResonator, Rarity.Legendary, "Forte: Memory Projector"],
      [MapRegion.Rinascita, Rarity.Legendary],
    ],
  },
  {
    name: "Suihe",
    tags: [
      [Kind.Npc, Rarity.Legendary],
      [CharacterTrait.NpcResonator, Rarity.Legendary, "Forte: wounds that close on their own"],
    ],
  },
  {
    name: "Sumika",
    tags: [
      [Kind.Npc, Rarity.Legendary],
      [CharacterTrait.NpcResonator, Rarity.Legendary, "Forte: forming ambers"],
    ],
  },
  { name: "Zahira", tags: [[Kind.Npc, Rarity.Legendary], [CharacterTrait.NpcResonator, Rarity.Legendary]] },
  {
    name: "Vantier",
    tags: [
      [Kind.Npc, Rarity.Legendary],
      [CharacterTrait.NpcResonator, Rarity.Legendary, "Forte: infusing her frequency into stickers"],
    ],
  },
  { name: "Shiyu", tags: [[Kind.Npc, Rarity.Legendary], [CharacterTrait.NpcResonator, Rarity.Legendary]] },
  { name: "Aeolus", tags: [[Kind.Npc, Rarity.Legendary], [CharacterTrait.NpcResonator, Rarity.Legendary]] },
  {
    name: "Lixian",
    tags: [
      [Kind.Npc, Rarity.Legendary],
      [CharacterTrait.NpcResonator, Rarity.Legendary, "a Startorch Synchronist"],
      [MapRegion.RoyaFrostlands, Rarity.Legendary],
    ],
  },
  { name: "Rosemary", tags: [[Kind.Npc, Rarity.Legendary], [CharacterTrait.NpcResonator, Rarity.Legendary]] },

  // Named non-playable story characters, ranked off main-story dialogue lines in the 3.8 datamine; a region only
  // where certain.
  { name: "Abby", tags: [[Kind.Npc, Rarity.Common]] },
  {
    name: "Grand Architect",
    tags: [
      [Kind.Npc, Rarity.Common],
      [CharacterTrait.TheFractsidus, Rarity.Common],
      [CharacterTrait.NpcResonator, Rarity.Common],
    ],
  },

  {
    name: "Cristoforo",
    tags: [
      [Kind.Npc, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Uncommon],
      [CharacterTrait.NpcResonator, Rarity.Rare],
    ],
  },
  {
    name: "Avidius",
    tags: [
      [Kind.Npc, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Uncommon],
      [CharacterTrait.NpcResonator, Rarity.Rare],
    ],
  },
  { name: "Chimera", tags: [[Kind.Npc, Rarity.Rare]] },
  { name: "Imperator", tags: [[Kind.Npc, Rarity.Rare], [MapRegion.Rinascita, Rarity.Uncommon]] },
  {
    name: "Dhalifa",
    tags: [
      [Kind.Npc, Rarity.Rare],
      [MapRegion.RoyaFrostlands, Rarity.Uncommon],
      [CharacterTrait.NpcResonator, Rarity.Epic],
    ],
  },
  {
    name: "Nivora",
    tags: [
      [Kind.Npc, Rarity.Rare],
      [MapRegion.RoyaFrostlands, Rarity.Uncommon],
      [CharacterTrait.NpcResonator, Rarity.Rare],
    ],
  },
  {
    name: "The Shaper",
    tags: [[Kind.Npc, Rarity.Rare], [MapRegion.RoyaFrostlands, Rarity.Uncommon]],
    aliases: ["Shaper", "Isander"],
  },
  { name: "Namipon", tags: [[Kind.Npc, Rarity.Rare]] },

  { name: "Ahab", tags: [[Kind.Npc, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]] },
  { name: "Nestor", tags: [[Kind.Npc, Rarity.Rare]] },
  { name: "Gyokuro", tags: [[Kind.Npc, Rarity.Rare]] },
  { name: "Pascar", tags: [[Kind.Npc, Rarity.Rare]] },
  { name: "Priest Alessio", tags: [[Kind.Npc, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]], aliases: ["Alessio"] },
  { name: "Ms. Voss", tags: [[Kind.Npc, Rarity.Rare]], aliases: ["Voss"] },
  { name: "Sevi", tags: [[Kind.Npc, Rarity.Rare],
    [CharacterTrait.NpcResonator, Rarity.Epic]], aliases: ["Professor Sevi"] },
  { name: "N.A.N.A.", tags: [[Kind.Npc, Rarity.Rare]], aliases: ["NANA"] },
  { name: "Margherita", tags: [[Kind.Npc, Rarity.Rare]] },
  {
    name: "Fulmine",
    tags: [
      [Kind.Npc, Rarity.Rare],
      [CharacterTrait.NpcResonator, Rarity.Wuwillion, "Forte: Celluloid Chronicle"],
      [MapRegion.Rinascita, Rarity.Rare],
    ],
    aliases: ["Mr. Fulmine"],
  },
  { name: "Geshu Lin", tags: [[Kind.Npc, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]] },
  { name: "Xinyi", tags: [[Kind.Npc, Rarity.Rare]] },
  { name: "Zhiyuan", tags: [[Kind.Npc, Rarity.Rare]] },
  { name: "Weining", tags: [[Kind.Npc, Rarity.Rare]] },
  { name: "Lenore", tags: [[Kind.Npc, Rarity.Rare]] },
  { name: "Liangyu", tags: [[Kind.Npc, Rarity.Rare]] },

  { name: "Starbuck", tags: [[Kind.Npc, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  // Startorch Academy's search AI, in its literature center
  {
    name: "I.R.I.S.",
    tags: [[Kind.Npc, Rarity.Epic], [MapRegion.RoyaFrostlands, Rarity.Epic]],
    aliases: ["IRIS", "I.R.I.S"],
  },
  { name: "Ishmael", tags: [[Kind.Npc, Rarity.Epic]] },
  { name: "Hadrian III", tags: [[Kind.Npc, Rarity.Epic]], aliases: ["Hadrian"] },
  { name: "Lillibet", tags: [[Kind.Npc, Rarity.Epic], [MapRegion.Rinascita, Rarity.Epic]] },
  { name: "Insula", tags: [[Kind.Npc, Rarity.Epic]] },
  { name: "Itzel", tags: [[Kind.Npc, Rarity.Epic]] },
  { name: "Bardolino", tags: [[Kind.Npc, Rarity.Epic]] },
  { name: "Shifan", tags: [[Kind.Npc, Rarity.Epic]] },
  { name: "Xiang-LEE", tags: [[Kind.Npc, Rarity.Epic]] },
  { name: "Mahn", tags: [[Kind.Npc, Rarity.Epic]] },
  { name: "Rakosan", tags: [[Kind.Npc, Rarity.Epic], [MapRegion.RoyaFrostlands, Rarity.Epic]] },
  { name: "Talkie", tags: [[Kind.Npc, Rarity.Epic], [MapRegion.RoyaFrostlands, Rarity.Epic]] },
  { name: "Warren", tags: [[Kind.Npc, Rarity.Epic], [MapRegion.RoyaFrostlands, Rarity.Epic]] },
  {
    name: "Grimm",
    tags: [
      [Kind.Npc, Rarity.Epic],
      [CharacterTrait.NpcResonator, Rarity.Rare],
      [CharacterTrait.Dead, Rarity.Rare, "on Lily's train, of the Resonator War"],
    ],
    aliases: ["Mr. Grimm"],
  },
  { name: "Arman", tags: [[Kind.Npc, Rarity.Epic], [MapRegion.RoyaFrostlands, Rarity.Epic]] },
  { name: "Muyu", tags: [[Kind.Npc, Rarity.Epic]] },
  { name: "Q-L1NG", tags: [[Kind.Npc, Rarity.Epic]] },
  { name: "Meta", tags: [[Kind.Npc, Rarity.Epic]] },

  { name: "Queequeg", tags: [[Kind.Npc, Rarity.Legendary], [MapRegion.Rinascita, Rarity.Legendary]] },
  {
    name: "Nyarla",
    tags: [
      [Kind.Npc, Rarity.Legendary],
      [CharacterTrait.NpcResonator, Rarity.Epic, "Forte: invisibility"],
    ],
    aliases: ["Madame Nyarla"],
  },
  { name: "Colleen", tags: [[Kind.Npc, Rarity.Legendary], [MapRegion.Rinascita, Rarity.Legendary]] },
  { name: "Aldric", tags: [[Kind.Npc, Rarity.Legendary]] },
  { name: "Capollo", tags: [[Kind.Npc, Rarity.Legendary], [MapRegion.Rinascita, Rarity.Legendary]] },
  { name: "Uncle Fu", tags: [[Kind.Npc, Rarity.Legendary]] },
  { name: "Beatrice", tags: [[Kind.Npc, Rarity.Legendary], [MapRegion.TheBlackShores, Rarity.Legendary]] },
  { name: "Monica", tags: [[Kind.Npc, Rarity.Legendary], [MapRegion.TheBlackShores, Rarity.Legendary]] },
  { name: "KU-Key", tags: [[Kind.Npc, Rarity.Legendary]] },
  { name: "Valentina", tags: [[Kind.Npc, Rarity.Legendary], [MapRegion.TheBlackShores, Rarity.Legendary]] },
  { name: "Platya", tags: [[Kind.Npc, Rarity.Legendary]] },
  { name: "Fillet Fairmaiden", tags: [[Kind.Npc, Rarity.Legendary]] },
  { name: "King Auto", tags: [[Kind.Npc, Rarity.Legendary]] },
  { name: "Minna", tags: [[Kind.Npc, Rarity.Legendary], [MapRegion.RoyaFrostlands, Rarity.Legendary]] },
  { name: "Mayo", tags: [[Kind.Npc, Rarity.Legendary]] },
  { name: "Lenie", tags: [[Kind.Npc, Rarity.Legendary], [MapRegion.RoyaFrostlands, Rarity.Legendary]] },
  { name: "Jadie", tags: [[Kind.Npc, Rarity.Legendary]] },
  { name: "Maja", tags: [[Kind.Npc, Rarity.Legendary]] },
  { name: "Professor Sakya", tags: [[Kind.Npc, Rarity.Legendary]], aliases: ["Sakya"] },

  { name: "Maji", tags: [[Kind.Npc, Rarity.Wuwillion], [MapRegion.Huanglong, Rarity.Wuwillion]] },
];
