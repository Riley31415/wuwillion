import type { Answer } from "../answer.js";
import { Misc, MusicType, Rarity, Version, Year } from "../tags.js";

export const MUSIC: Answer[] = [
  // the official label's releases on MusicBrainz (May 2024 - Nov 2026): EPs, singles and OST albums, and the few
  // tracks everyone knows (the 1.0 themes, the boss and city songs)
  {
    name: "The King of Wayward Souls (Self Proclaimed) (But Destined)",
    tags: [[Misc.Music, Rarity.Common], [MusicType.Ep, Rarity.Common], [Year.Y2025, Rarity.Common]],
    aliases: ["The King of Wayward Souls"],
  },
  {
    name: "Grand Feast Daydream",
    tags: [[Misc.Music, Rarity.Common], [MusicType.Ep, Rarity.Common], [Year.Y2024, Rarity.Common]],
  },
  {
    name: "Daisy Crown",
    tags: [[Misc.Music, Rarity.Common], [MusicType.Single, Rarity.Common], [Year.Y2025, Rarity.Common]],
  },
  {
    name: "Waking of a World",
    tags: [
      [Misc.Music, Rarity.Common],
      [MusicType.Ep, Rarity.Common],
      [Year.Y2024, Rarity.Common],
      [Misc.VersionTitle, Rarity.Uncommon],
      [Version.V1_0, Rarity.Common],
    ],
  },
  {
    name: "An Unfinished Song",
    tags: [[Misc.Music, Rarity.Common], [MusicType.Ep, Rarity.Common], [Year.Y2024, Rarity.Common]],
  },
  {
    name: "Saving Light",
    tags: [[Misc.Music, Rarity.Common], [MusicType.Single, Rarity.Common], [Year.Y2024, Rarity.Common]],
  },
  {
    name: "Thawing Fates",
    tags: [[Misc.Music, Rarity.Common], [MusicType.Ep, Rarity.Common], [Year.Y2024, Rarity.Common]],
    aliases: ["Thawing Fates EP"],
  },
  {
    name: "Against the Tide",
    tags: [[Misc.Music, Rarity.Common], [MusicType.Single, Rarity.Common], [Year.Y2025, Rarity.Common]],
  },
  {
    name: "Everflow",
    tags: [[Misc.Music, Rarity.Common], [MusicType.Ep, Rarity.Common], [Year.Y2025, Rarity.Common]],
    aliases: ["Everyflow"],
  },

  {
    name: "Dancing Through Fantasies",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "A Million Possibilities",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Uncommon], [Year.Y2024, Rarity.Uncommon]],
  },
  {
    name: "To the New World",
    tags: [[Misc.Music, Rarity.Common], [MusicType.Ost, Rarity.Uncommon], [Year.Y2024, Rarity.Uncommon]],
  },
  {
    name: "Off Work?",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ep, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
    aliases: ["OFF WORK"],
  },
  {
    name: "Elusive Seas",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ep, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "Lulala! Lululala!",
    tags: [[Misc.Music, Rarity.Uncommon], [MusicType.Ep, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "Ciaccona's Song",
    tags: [[Misc.Music, Rarity.Common], [MusicType.Single, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "Eversinging Song",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "Running For Your Life",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "Requiem of the Beyond",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ep, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "One More Wish",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Uncommon], [Year.Y2026, Rarity.Uncommon]],
  },
  {
    name: "Unwavering Startorch",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ep, Rarity.Uncommon], [Year.Y2026, Rarity.Uncommon]],
  },
  {
    name: "Slashing Bloom",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
    aliases: ["Kirisaku"],
  },
  {
    name: "Dawnbreaker",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ep, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "Seishuku",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Uncommon], [Year.Y2026, Rarity.Uncommon]],
    aliases: ["Seishuku (2nd Anniversary Fes. Commemorative Theme)"],
  },
  {
    name: "Daybreak Arises",
    tags: [
      [Misc.Music, Rarity.Rare, "To the New World"],
      [MusicType.Track, Rarity.Uncommon],
      [Year.Y2024, Rarity.Uncommon],
    ],
  },
  {
    name: "Every Day A Carnival",
    tags: [
      [Misc.Music, Rarity.Rare, "Sleepless Jubilation"],
      [MusicType.Track, Rarity.Uncommon],
      [Year.Y2025, Rarity.Uncommon],
    ],
  },
  {
    name: "Whispered Whims of the Wind",
    tags: [
      [Misc.Music, Rarity.Rare, "Ciaccona's Song"],
      [MusicType.Track, Rarity.Uncommon],
      [Year.Y2025, Rarity.Uncommon],
    ],
  },
  {
    name: "Lingering Summer Light",
    tags: [
      [Misc.Music, Rarity.Rare, "Dawn over the Ruins"],
      [MusicType.Track, Rarity.Uncommon],
      [Year.Y2025, Rarity.Uncommon],
    ],
  },

  { name: "ONE", tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]] },
  {
    name: "Into the Depths",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2024, Rarity.Rare]],
  },
  {
    name: "Daydream Lullaby",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2024, Rarity.Rare]],
  },
  { name: "Ego", tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2024, Rarity.Rare]] },
  {
    name: "Duplicitous Tower",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ep, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Sleepless Jubilation",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Midnight Enchantment",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "There's No Moonlight This Night",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Sun Chaser's Path",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Where the Blade Never Sleeps",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "To the Finale",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  { name: "Dawn Breaks", tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]] },
  {
    name: "She Who Defies All Measures",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Glory in Revelry",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Endless Pulse",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Dreams of the Deep",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Everflowing with You",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Beautiful Tomorrow",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Dawn over the Ruins",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Second Sunrise",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  { name: "Neo-Tide", tags: [[Misc.Music, Rarity.Rare], [MusicType.Remix, Rarity.Rare], [Year.Y2025, Rarity.Rare]] },
  {
    name: "Catch Me If You Can",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Fleet Snowfluff",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ep, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  {
    name: "Fly Toward Spring",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  {
    name: "The Night the Stars Left No Trail",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ep, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  {
    name: "Beneath Frostlands, the Startorch Burns",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Unwritten in the Stars",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  {
    name: "Aphelion [Galbrena's Lullaby]",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
    aliases: ["Aphelion"],
  },
  {
    name: "Deadline Disco",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Ode to Hsin and Moon",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  {
    name: "Songs for the Waking Moon",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  { name: "Oaths Unbent", tags: [[Misc.Music, Rarity.Rare], [MusicType.Ep, Rarity.Rare], [Year.Y2026, Rarity.Rare]] },
  {
    name: "Hsin's Wish",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  {
    name: "Myriad Notes, Ever New",
    tags: [[Misc.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  {
    name: "Song of KU-Roro",
    tags: [
      [Misc.Music, Rarity.Rare, "Into the Depths"],
      [MusicType.Track, Rarity.Rare],
      [Year.Y2024, Rarity.Rare],
    ],
  },
  {
    name: "Moonlit Solitude",
    tags: [
      [Misc.Music, Rarity.Rare, "Unending Verses"],
      [MusicType.Track, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "Lifted Clouds of Eons",
    tags: [
      [Misc.Music, Rarity.Rare, "To the New World"],
      [MusicType.Track, Rarity.Rare],
      [Year.Y2024, Rarity.Rare],
    ],
  },
  {
    name: "Bustling Streets",
    tags: [
      [Misc.Music, Rarity.Rare, "To the New World"],
      [MusicType.Track, Rarity.Rare],
      [Year.Y2024, Rarity.Rare],
    ],
  },
  {
    name: "Chase the Moon",
    tags: [
      [Misc.Music, Rarity.Rare, "To the New World"],
      [MusicType.Track, Rarity.Rare],
      [Year.Y2024, Rarity.Rare],
    ],
  },
  {
    name: "Loneliness in Resonant Chamber",
    tags: [
      [Misc.Music, Rarity.Rare, "Thaw of Eons"],
      [MusicType.Track, Rarity.Rare],
      [Year.Y2024, Rarity.Rare],
    ],
  },
  {
    name: "Astrum Unicum",
    tags: [
      [Misc.Music, Rarity.Rare, "Into the Depths"],
      [MusicType.Track, Rarity.Rare],
      [Year.Y2024, Rarity.Rare],
    ],
  },
  {
    name: "Daybreak Descends",
    tags: [
      [Misc.Music, Rarity.Rare, "To the New World"],
      [MusicType.Track, Rarity.Rare],
      [Year.Y2024, Rarity.Rare],
    ],
  },
  {
    name: "With Glory I Shall Fall",
    tags: [
      [Misc.Music, Rarity.Rare, "Duplicitous Tower"],
      [MusicType.Track, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "Chasing Daylight",
    tags: [
      [Misc.Music, Rarity.Rare, "Dawn Breaks"],
      [MusicType.Track, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "A Small Miracle",
    tags: [
      [Misc.Music, Rarity.Rare, "Fly Toward Spring"],
      [MusicType.Track, Rarity.Rare],
      [Year.Y2026, Rarity.Rare],
    ],
  },
  {
    name: "Vernal Days Dreamed by the Star",
    tags: [
      [Misc.Music, Rarity.Rare, "The Night the Stars Left No Trail"],
      [MusicType.Track, Rarity.Rare],
      [Year.Y2026, Rarity.Rare],
    ],
  },
  {
    name: "Venture into the Unknown",
    tags: [
      [Misc.Music, Rarity.Rare, "Beneath Frostlands, the Startorch Burns"],
      [MusicType.Track, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "Ode to Hsin and Moon: Endless Yearning",
    tags: [
      [Misc.Music, Rarity.Rare, "Ode to Hsin and Moon"],
      [MusicType.Track, Rarity.Rare],
      [Year.Y2026, Rarity.Rare],
    ],
  },
  {
    name: "Ode to Hsin and Moon: Whither Away?",
    tags: [
      [Misc.Music, Rarity.Rare, "Ode to Hsin and Moon"],
      [MusicType.Track, Rarity.Rare],
      [Year.Y2026, Rarity.Rare],
    ],
  },

  {
    name: "Stars Intertwined Music Collection, Vol.1",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2024, Rarity.Epic]],
    aliases: ["Stars Intertwined Vol.1"],
  },
  {
    name: "Unending Verses",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2025, Rarity.Epic]],
  },
  {
    name: "Stars Intertwined Music Collection, Vol.4",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
    aliases: ["Stars Intertwined Vol.4"],
  },
  {
    name: "After School Hours",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "An Untitled Long Poem",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2025, Rarity.Epic]],
  },
  {
    name: "Stars Intertwined Music Selection Vol.2",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2025, Rarity.Epic]],
    aliases: ["Stars Intertwined Vol.2", "Stars Intertwined Music Collection, Vol.2"],
  },
  {
    name: "Melodic Verses",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2025, Rarity.Epic]],
  },
  {
    name: "Traveler over the Mountains",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2025, Rarity.Epic]],
  },
  {
    name: "Dasvidaniya",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Gilded Expectations",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Until the Snow Settles",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Decensus Ad Nihilum",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Thawing Light",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Beneath the Stars of the Old Night",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "L!!!!ght",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
    aliases: ["Light"],
  },
  {
    name: "JUST WITH YOU - After School with You",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Stars Intertwined Music Collection, Vol.3",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
    aliases: ["Stars Intertwined Vol.3"],
  },
  {
    name: "Flowers in a Dream",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  { name: "Lily Grace", tags: [[Misc.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]] },
  { name: "Replay", tags: [[Misc.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]] },
  {
    name: "Turning Around",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Brand New Sky",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Lullaby in the Shell",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Traces of the Transcendent",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  { name: "Eisodus", tags: [[Misc.Music, Rarity.Epic], [MusicType.Ep, Rarity.Epic], [Year.Y2026, Rarity.Epic]] },
  {
    name: "No One Told Me",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  { name: "In The Wind", tags: [[Misc.Music, Rarity.Epic], [MusicType.Ep, Rarity.Epic], [Year.Y2026, Rarity.Epic]] },
  {
    name: "Outside the Mountain",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Ep, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "When Spring Returns",
    tags: [[Misc.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "The Beginning of Our Story",
    tags: [
      [Misc.Music, Rarity.Epic, "Stars Intertwined Music Collection, Vol.1"],
      [MusicType.Track, Rarity.Epic],
      [Year.Y2024, Rarity.Epic],
    ],
  },
  {
    name: "When the Camellia Bleeds",
    tags: [
      [Misc.Music, Rarity.Epic, "Ego"],
      [MusicType.Track, Rarity.Epic],
      [Year.Y2024, Rarity.Epic],
    ],
  },
  {
    name: "Eternity in a Breath",
    tags: [
      [Misc.Music, Rarity.Epic, "She Who Defies All Measures"],
      [MusicType.Track, Rarity.Epic],
      [Year.Y2025, Rarity.Epic],
    ],
  },
  {
    name: "Starfaring",
    tags: [
      [Misc.Music, Rarity.Epic, "Beneath Frostlands, the Startorch Burns"],
      [MusicType.Track, Rarity.Epic],
      [Year.Y2025, Rarity.Epic],
    ],
  },

  {
    name: "Fleet Snowfluff's Practice Time",
    tags: [[Misc.Music, Rarity.Legendary], [MusicType.Single, Rarity.Legendary], [Year.Y2026, Rarity.Legendary]],
  },

  {
    name: "Mourning Aix's Dance",
    tags: [
      [Misc.Music, Rarity.Wuwillion, "To the New World"],
      [MusicType.Track, Rarity.Wuwillion],
      [Year.Y2024, Rarity.Wuwillion],
    ],
  },

  // the Expedition Motorbike's Heart Radio Channel (3.0 on): the collabs' licensed songs, unlocked in their events
  // and kept in the Archive of Melodies too
  {
    name: "I Really Want to Stay at Your House",
    tags: [
      [Misc.Music, Rarity.Uncommon, "Rosa Walton, Cyberpunk: Edgerunners"], [Version.V3_4, Rarity.Uncommon],
      [MusicType.Radio, Rarity.Uncommon],
      [Year.Y2026, Rarity.Uncommon],
    ],
    aliases: ["I Really Want to Stay", "Stay at Your House"],
  },
  {
    name: "Last Surprise",
    tags: [
      [Misc.Music, Rarity.Uncommon, "Persona 5 Royal"], [Version.V3_2, Rarity.Uncommon],
      [MusicType.Radio, Rarity.Uncommon],
      [Year.Y2026, Rarity.Uncommon],
    ],
  },
  {
    name: "Life Will Change",
    tags: [
      [Misc.Music, Rarity.Rare, "Persona 5 Royal"], [Version.V3_0, Rarity.Rare],
      [MusicType.Radio, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "Rivers in the Desert",
    tags: [
      [Misc.Music, Rarity.Rare, "Persona 5 Royal"], [Version.V3_2, Rarity.Rare],
      [MusicType.Radio, Rarity.Rare],
      [Year.Y2026, Rarity.Rare],
    ],
  },
  {
    name: "Beneath the Mask",
    tags: [
      [Misc.Music, Rarity.Rare, "Persona 5 Royal"], [Version.V3_0, Rarity.Rare],
      [MusicType.Radio, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "Undefeatable",
    tags: [
      [Misc.Music, Rarity.Rare, "Sonic Frontiers"], [Version.V3_0, Rarity.Rare],
      [MusicType.Radio, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "Color Your Night",
    tags: [
      [Misc.Music, Rarity.Rare, "Persona 3 Reload"], [Version.V3_0, Rarity.Rare],
      [MusicType.Radio, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "Full Moon Full Life",
    tags: [
      [Misc.Music, Rarity.Epic, "Persona 3 Reload"], [Version.V3_0, Rarity.Epic],
      [MusicType.Radio, Rarity.Epic],
      [Year.Y2025, Rarity.Epic],
    ],
  },
  {
    name: "Hoshi To Bokura To",
    tags: [
      [Misc.Music, Rarity.Epic, "Persona 5 Royal"], [Version.V3_2, Rarity.Epic],
      [MusicType.Radio, Rarity.Epic],
      [Year.Y2026, Rarity.Epic],
    ],
    aliases: ["Hoshi to Bokura"],
  },
  {
    name: "Find Your Flame",
    tags: [
      [Misc.Music, Rarity.Epic, "Shadow's theme, Sonic X Shadow Generations"],
      [Version.V3_0, Rarity.Epic],
      [MusicType.Radio, Rarity.Epic],
      [Year.Y2025, Rarity.Epic],
    ],
  },
];
