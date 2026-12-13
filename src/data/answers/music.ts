import type { Answer } from "../answer.js";
import { Album, Kind, MusicType, Rarity, Version, Year } from "../tags.js";

export const MUSIC: Answer[] = [
  // the official label's releases on MusicBrainz (May 2024 - Nov 2026): EPs, singles and OST albums, and the few
  // tracks everyone knows (the 1.0 themes, the boss and city songs)
  {
    name: "The King of Wayward Souls (Self Proclaimed) (But Destined)",
    tags: [[Kind.Music, Rarity.Common], [MusicType.Ep, Rarity.Common], [Year.Y2025, Rarity.Common]],
    aliases: ["The King of Wayward Souls"],
  },
  {
    name: "Grand Feast Daydream",
    tags: [[Kind.Music, Rarity.Common], [MusicType.Ep, Rarity.Common], [Year.Y2024, Rarity.Common]],
  },
  {
    name: "Daisy Crown",
    tags: [[Kind.Music, Rarity.Common], [MusicType.Single, Rarity.Common], [Year.Y2025, Rarity.Common]],
  },
  {
    name: "Waking of a World",
    tags: [
      [Kind.Music, Rarity.Common],
      [MusicType.Ep, Rarity.Common],
      [Year.Y2024, Rarity.Common],
      [Kind.VersionTitle, Rarity.Uncommon],
      [Version.V1_0, Rarity.Common],
    ],
  },
  {
    name: "An Unfinished Song",
    tags: [[Kind.Music, Rarity.Common], [MusicType.Ep, Rarity.Common], [Year.Y2024, Rarity.Common]],
  },
  {
    name: "Saving Light",
    tags: [[Kind.Music, Rarity.Common], [MusicType.Single, Rarity.Common], [Year.Y2024, Rarity.Common]],
  },
  {
    name: "Thawing Fates",
    tags: [[Kind.Music, Rarity.Common], [MusicType.Ep, Rarity.Common], [Year.Y2024, Rarity.Common]],
    aliases: ["Thawing Fates EP"],
  },
  {
    name: "Against the Tide",
    tags: [[Kind.Music, Rarity.Common], [MusicType.Single, Rarity.Common], [Year.Y2025, Rarity.Common]],
  },
  {
    name: "Everflow",
    tags: [[Kind.Music, Rarity.Common], [MusicType.Ep, Rarity.Common], [Year.Y2025, Rarity.Common]],
    aliases: ["Everyflow"],
  },

  {
    name: "Dancing Through Fantasies",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "A Million Possibilities",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Uncommon], [Year.Y2024, Rarity.Uncommon]],
  },
  {
    name: "To the New World",
    tags: [[Kind.Music, Rarity.Common], [MusicType.Ost, Rarity.Uncommon], [Year.Y2024, Rarity.Uncommon]],
  },
  {
    name: "Off Work?",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ep, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
    aliases: ["OFF WORK"],
  },
  {
    name: "Elusive Seas",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ep, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "Lulala! Lululala!",
    tags: [[Kind.Music, Rarity.Uncommon], [MusicType.Ep, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "Ciaccona's Song",
    tags: [[Kind.Music, Rarity.Common], [MusicType.Single, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "Eversinging Song",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "Running For Your Life",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "Requiem of the Beyond",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ep, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "One More Wish",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Uncommon], [Year.Y2026, Rarity.Uncommon]],
  },
  {
    name: "Unwavering Startorch",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ep, Rarity.Uncommon], [Year.Y2026, Rarity.Uncommon]],
  },
  {
    name: "Slashing Bloom",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
    aliases: ["Kirisaku"],
  },
  {
    name: "Dawnbreaker",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ep, Rarity.Uncommon], [Year.Y2025, Rarity.Uncommon]],
  },
  {
    name: "Seishuku",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Uncommon], [Year.Y2026, Rarity.Uncommon]],
    aliases: ["Seishuku (2nd Anniversary Fes. Commemorative Theme)"],
  },
  {
    name: "Daybreak Arises",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Uncommon],
      [Album.ToTheNewWorld, Rarity.Uncommon],
      [Year.Y2024, Rarity.Uncommon],
    ],
  },
  {
    name: "Every Day A Carnival",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Uncommon],
      [Album.SleeplessJubilation, Rarity.Uncommon],
      [Year.Y2025, Rarity.Uncommon],
    ],
  },
  {
    name: "Whispered Whims of the Wind",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Uncommon],
      [Album.CiacconaSSong, Rarity.Uncommon],
      [Year.Y2025, Rarity.Uncommon],
    ],
  },
  {
    name: "Lingering Summer Light",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Uncommon],
      [Album.DawnOverTheRuins, Rarity.Uncommon],
      [Year.Y2025, Rarity.Uncommon],
    ],
  },

  { name: "ONE", tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]] },
  {
    name: "Into the Depths",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2024, Rarity.Rare]],
  },
  {
    name: "Daydream Lullaby",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2024, Rarity.Rare]],
  },
  { name: "Ego", tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2024, Rarity.Rare]] },
  {
    name: "Duplicitous Tower",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ep, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Sleepless Jubilation",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Midnight Enchantment",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "There's No Moonlight This Night",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Sun Chaser's Path",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Where the Blade Never Sleeps",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "To the Finale",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  { name: "Dawn Breaks", tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]] },
  {
    name: "She Who Defies All Measures",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Glory in Revelry",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Endless Pulse",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Dreams of the Deep",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Everflowing with You",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Beautiful Tomorrow",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Dawn over the Ruins",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Second Sunrise",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  { name: "Neo-Tide", tags: [[Kind.Music, Rarity.Rare], [MusicType.Remix, Rarity.Rare], [Year.Y2025, Rarity.Rare]] },
  {
    name: "Catch Me If You Can",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Fleet Snowfluff",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ep, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  {
    name: "Fly Toward Spring",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  {
    name: "The Night the Stars Left No Trail",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ep, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  {
    name: "Beneath Frostlands, the Startorch Burns",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Unwritten in the Stars",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  {
    name: "Aphelion [Galbrena's Lullaby]",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
    aliases: ["Aphelion"],
  },
  {
    name: "Deadline Disco",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2025, Rarity.Rare]],
  },
  {
    name: "Ode to Hsin and Moon",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  {
    name: "Songs for the Waking Moon",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  { name: "Oaths Unbent", tags: [[Kind.Music, Rarity.Rare], [MusicType.Ep, Rarity.Rare], [Year.Y2026, Rarity.Rare]] },
  {
    name: "Hsin's Wish",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Single, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  {
    name: "Myriad Notes, Ever New",
    tags: [[Kind.Music, Rarity.Rare], [MusicType.Ost, Rarity.Rare], [Year.Y2026, Rarity.Rare]],
  },
  {
    name: "Song of KU-Roro",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Rare],
      [Album.IntoTheDepths, Rarity.Rare],
      [Year.Y2024, Rarity.Rare],
    ],
  },
  {
    name: "Moonlit Solitude",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Rare],
      [Album.UnendingVerses, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "Lifted Clouds of Eons",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Rare],
      [Album.ToTheNewWorld, Rarity.Rare],
      [Year.Y2024, Rarity.Rare],
    ],
  },
  {
    name: "Bustling Streets",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Rare],
      [Album.ToTheNewWorld, Rarity.Rare],
      [Year.Y2024, Rarity.Rare],
    ],
  },
  {
    name: "Chase the Moon",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Rare],
      [Album.ToTheNewWorld, Rarity.Rare],
      [Year.Y2024, Rarity.Rare],
    ],
  },
  {
    name: "Loneliness in Resonant Chamber",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Rare],
      [Album.ThawOfEons, Rarity.Rare],
      [Year.Y2024, Rarity.Rare],
    ],
  },
  {
    name: "Astrum Unicum",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Rare],
      [Album.IntoTheDepths, Rarity.Rare],
      [Year.Y2024, Rarity.Rare],
    ],
  },
  {
    name: "Daybreak Descends",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Rare],
      [Album.ToTheNewWorld, Rarity.Rare],
      [Year.Y2024, Rarity.Rare],
    ],
  },
  {
    name: "With Glory I Shall Fall",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Rare],
      [Album.DuplicitousTower, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "Chasing Daylight",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Rare],
      [Album.DawnBreaks, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "A Small Miracle",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Rare],
      [Album.FlyTowardSpring, Rarity.Rare],
      [Year.Y2026, Rarity.Rare],
    ],
  },
  {
    name: "Vernal Days Dreamed by the Star",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Rare],
      [Album.TheNightTheStarsLeftNoTrail, Rarity.Rare],
      [Year.Y2026, Rarity.Rare],
    ],
  },
  {
    name: "Venture into the Unknown",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Rare],
      [Album.BeneathFrostlands, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "Ode to Hsin and Moon: Endless Yearning",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Rare],
      [Album.OdeToHsinAndMoon, Rarity.Rare],
      [Year.Y2026, Rarity.Rare],
    ],
  },
  {
    name: "Ode to Hsin and Moon: Whither Away?",
    tags: [
      [Kind.Music, Rarity.Rare],
      [MusicType.Track, Rarity.Rare],
      [Album.OdeToHsinAndMoon, Rarity.Rare],
      [Year.Y2026, Rarity.Rare],
    ],
  },

  {
    name: "Stars Intertwined Music Collection, Vol.1",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2024, Rarity.Epic]],
    aliases: ["Stars Intertwined Vol.1"],
  },
  {
    name: "Unending Verses",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2025, Rarity.Epic]],
  },
  {
    name: "Stars Intertwined Music Collection, Vol.4",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
    aliases: ["Stars Intertwined Vol.4"],
  },
  {
    name: "After School Hours",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "An Untitled Long Poem",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2025, Rarity.Epic]],
  },
  {
    name: "Stars Intertwined Music Selection Vol.2",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2025, Rarity.Epic]],
    aliases: ["Stars Intertwined Vol.2", "Stars Intertwined Music Collection, Vol.2"],
  },
  {
    name: "Melodic Verses",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2025, Rarity.Epic]],
  },
  {
    name: "Traveler over the Mountains",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2025, Rarity.Epic]],
  },
  {
    name: "Dasvidaniya",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Gilded Expectations",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Until the Snow Settles",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Decensus Ad Nihilum",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Thawing Light",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Beneath the Stars of the Old Night",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "L!!!!ght",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
    aliases: ["Light"],
  },
  {
    name: "JUST WITH YOU - After School with You",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Stars Intertwined Music Collection, Vol.3",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
    aliases: ["Stars Intertwined Vol.3"],
  },
  {
    name: "Flowers in a Dream",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  { name: "Lily Grace", tags: [[Kind.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]] },
  { name: "Replay", tags: [[Kind.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]] },
  {
    name: "Turning Around",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Brand New Sky",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Lullaby in the Shell",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "Traces of the Transcendent",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ost, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  { name: "Eisodus", tags: [[Kind.Music, Rarity.Epic], [MusicType.Ep, Rarity.Epic], [Year.Y2026, Rarity.Epic]] },
  {
    name: "No One Told Me",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  { name: "In The Wind", tags: [[Kind.Music, Rarity.Epic], [MusicType.Ep, Rarity.Epic], [Year.Y2026, Rarity.Epic]] },
  {
    name: "Outside the Mountain",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Ep, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "When Spring Returns",
    tags: [[Kind.Music, Rarity.Epic], [MusicType.Single, Rarity.Epic], [Year.Y2026, Rarity.Epic]],
  },
  {
    name: "The Beginning of Our Story",
    tags: [
      [Kind.Music, Rarity.Epic],
      [MusicType.Track, Rarity.Epic],
      [Album.StarsIntertwinedMusicCollection, Rarity.Epic],
      [Year.Y2024, Rarity.Epic],
    ],
  },
  {
    name: "When the Camellia Bleeds",
    tags: [
      [Kind.Music, Rarity.Epic],
      [MusicType.Track, Rarity.Epic],
      [Album.Ego, Rarity.Epic],
      [Year.Y2024, Rarity.Epic],
    ],
  },
  {
    name: "Eternity in a Breath",
    tags: [
      [Kind.Music, Rarity.Epic],
      [MusicType.Track, Rarity.Epic],
      [Album.SheWhoDefiesAllMeasures, Rarity.Epic],
      [Year.Y2025, Rarity.Epic],
    ],
  },
  {
    name: "Starfaring",
    tags: [
      [Kind.Music, Rarity.Epic],
      [MusicType.Track, Rarity.Epic],
      [Album.BeneathFrostlands, Rarity.Epic],
      [Year.Y2025, Rarity.Epic],
    ],
  },

  {
    name: "Fleet Snowfluff's Practice Time",
    tags: [[Kind.Music, Rarity.Legendary], [MusicType.Single, Rarity.Legendary], [Year.Y2026, Rarity.Legendary]],
  },

  {
    name: "Mourning Aix's Dance",
    tags: [
      [Kind.Music, Rarity.Wuwillion],
      [MusicType.Track, Rarity.Wuwillion],
      [Album.ToTheNewWorld, Rarity.Wuwillion],
      [Year.Y2024, Rarity.Wuwillion],
    ],
  },

  // the Expedition Motorbike's Heart Radio Channel (3.0 on): the collabs' licensed songs, unlocked in their events
  // and kept in the Archive of Melodies too
  {
    name: "I Really Want to Stay at Your House",
    tags: [
      [Kind.Music, Rarity.Uncommon, "Rosa Walton, Cyberpunk: Edgerunners"], [Version.V3_4, Rarity.Uncommon],
      [MusicType.Radio, Rarity.Uncommon],
      [Year.Y2026, Rarity.Uncommon],
    ],
    aliases: ["I Really Want to Stay", "Stay at Your House"],
  },
  {
    name: "Last Surprise",
    tags: [
      [Kind.Music, Rarity.Uncommon, "Persona 5 Royal"], [Version.V3_2, Rarity.Uncommon],
      [MusicType.Radio, Rarity.Uncommon],
      [Year.Y2026, Rarity.Uncommon],
    ],
  },
  {
    name: "Life Will Change",
    tags: [
      [Kind.Music, Rarity.Rare, "Persona 5 Royal"], [Version.V3_0, Rarity.Rare],
      [MusicType.Radio, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "Rivers in the Desert",
    tags: [
      [Kind.Music, Rarity.Rare, "Persona 5 Royal"], [Version.V3_2, Rarity.Rare],
      [MusicType.Radio, Rarity.Rare],
      [Year.Y2026, Rarity.Rare],
    ],
  },
  {
    name: "Beneath the Mask",
    tags: [
      [Kind.Music, Rarity.Rare, "Persona 5 Royal"], [Version.V3_0, Rarity.Rare],
      [MusicType.Radio, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "Undefeatable",
    tags: [
      [Kind.Music, Rarity.Rare, "Sonic Frontiers"], [Version.V3_0, Rarity.Rare],
      [MusicType.Radio, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "Color Your Night",
    tags: [
      [Kind.Music, Rarity.Rare, "Persona 3 Reload"], [Version.V3_0, Rarity.Rare],
      [MusicType.Radio, Rarity.Rare],
      [Year.Y2025, Rarity.Rare],
    ],
  },
  {
    name: "Full Moon Full Life",
    tags: [
      [Kind.Music, Rarity.Epic, "Persona 3 Reload"], [Version.V3_0, Rarity.Epic],
      [MusicType.Radio, Rarity.Epic],
      [Year.Y2025, Rarity.Epic],
    ],
  },
  {
    name: "Hoshi To Bokura To",
    tags: [
      [Kind.Music, Rarity.Epic, "Persona 5 Royal"], [Version.V3_2, Rarity.Epic],
      [MusicType.Radio, Rarity.Epic],
      [Year.Y2026, Rarity.Epic],
    ],
    aliases: ["Hoshi to Bokura"],
  },
  {
    name: "Find Your Flame",
    tags: [
      [Kind.Music, Rarity.Epic, "Shadow's theme, Sonic X Shadow Generations"],
      [Version.V3_0, Rarity.Epic],
      [MusicType.Radio, Rarity.Epic],
      [Year.Y2025, Rarity.Epic],
    ],
  },
];
