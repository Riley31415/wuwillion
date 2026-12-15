import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const MAIN_QUESTS: Entry[] = [
  // main story acts, interludes, afterstories and segues, by their quest-log titles (wuwa.aza.gg's quest list,
  // senseos.gg's story order); Ch.1 Act 8's title differs between sources, so the others are aliases
  {
    thing: Thing.FirstResonance,
    base: Rarity.Common,
    members: [
      [Thing.Sanhua], [Thing.Baizhi], [Thing.Mortefi], [Thing.Chixia], [Thing.Yuanwu],
      [Thing.Yangyang], [Thing.Jianxin], [Thing.Rover],
    ],
    aliases: ["First Resonance"],
  },
  {
    thing: Thing.Ch1Act7ThawOfEons,
    base: Rarity.Common,
    members: [
      [Thing.Sanhua], [Thing.Changli], [Thing.Jinhsi],
      [Thing.Phrolova], [Thing.Rover],
    ],
    aliases: ["Thaw of Eons"],
  },
  {
    thing: Thing.GrandWarstorm,
    base: Rarity.Common,
    members: [
      [Thing.Lingyang], [Thing.Baizhi], [Thing.Encore], [Thing.Mortefi], [Thing.Chixia],
      [Thing.Yuanwu], [Thing.Jiyan], [Thing.Yangyang], [Thing.Jianxin], [Thing.Aalto],
      [Thing.Jinhsi], [Thing.Verina], [Thing.Taoqi], [Thing.Rover],
      [Thing.RoverHavoc, undefined, "unlocked here"],
      [Thing.Jiyan],
    ],
    aliases: ["Grand Warstorm"],
  },
  {
    thing: Thing.ThroughTheSeaThouBreak,
    base: Rarity.Common,
    members: [
      [Thing.Brant], [Thing.Aalto], [Thing.Shorekeeper],
      [Thing.Phoebe], [Thing.Rover],
    ],
    aliases: ["Through the Sea Thou Break"],
  },
  {
    thing: Thing.UtteranceOfMarvelsI,
    base: Rarity.Rare,
    members: [
      [Thing.Baizhi], [Thing.Chixia], [Thing.Yangyang], [Thing.Jinhsi],
    ],
    aliases: ["Utterance of Marvels: I"],
  },
  {
    thing: Thing.EchoingMarche,
    base: Rarity.Rare,
    members: [
      [Thing.Chixia], [Thing.Yangyang], [Thing.Jianxin],
      [Thing.Rover],
      [Thing.Jiyan],
    ],
    aliases: ["Echoing Marche"],
  },
  {
    thing: Thing.OminousStar,
    base: Rarity.Rare,
    members: [
      [Thing.Sanhua], [Thing.Yangyang],
      [Thing.Rover],
    ],
    aliases: ["Ominous Star"],
  },
  {
    thing: Thing.ClashingBlades,
    base: Rarity.Rare,
    members: [
      [Thing.Sanhua], [Thing.Lingyang], [Thing.Changli], [Thing.Chixia], [Thing.Jiyan],
      [Thing.Yangyang], [Thing.Jinhsi], [Thing.Rover],
    ],
    aliases: ["Clashing Blades"],
  },
  {
    thing: Thing.Ch1Act8ToTheShoresEnd,
    base: Rarity.Common,
    members: [
      [Thing.Youhu], [Thing.Chixia], [Thing.Yangyang], [Thing.Aalto],
      [Thing.Shorekeeper], [Thing.Rover],
    ],
    aliases: ["To the Shore's End"],
  },
  {
    thing: Thing.RewindingRaindrops,
    base: Rarity.Rare,
    members: [
      [Thing.Baizhi], [Thing.Encore], [Thing.Chixia], [Thing.Yangyang],
      [Thing.Aalto], [Thing.Verina], [Thing.Camellya], [Thing.Rover],
      [Thing.Jiyan],
      [Thing.Camellya],
    ],
    aliases: ["Rewinding Raindrops"],
  },
  {
    thing: Thing.TheMaidenTheDefierTheDeathCrier,
    base: Rarity.Common,
    members: [
      [Thing.Carlotta], [Thing.Cartethyia], [Thing.Ciaccona],
      [Thing.Cantarella], [Thing.Rover],
      [Thing.RoverAero, undefined, "unlocked here, at the step Face Them"],
    ],
    aliases: ["The Maiden, The Defier, The Death Crier", "The Maiden, the Defier"],
  },
  {
    thing: Thing.DreamcatchersInTheSecretGardens,
    base: Rarity.Rare,
    members: [
      [Thing.Cartethyia], [Thing.Phrolova],
      [Thing.Rover],
    ],
    aliases: ["Dreamcatchers in the Secret Gardens", "Dreamcatcher in the Secret Gardens"],
  },
  {
    thing: Thing.RustSwordAndTheSun,
    base: Rarity.Rare,
    members: [
      [Thing.Augusta], [Thing.Iuno],
      [Thing.Rover],
    ],
    aliases: ["Rust, Sword and the Sun", "Rust, Sword, and the Sun"],
  },
  {
    thing: Thing.WhatBurnsBeneathFrostlands,
    base: Rarity.Rare,
    members: [
      [Thing.Mornye], [Thing.Lynae], [Thing.LuukHerssen],
      [Thing.Chisa], [Thing.Rover],
      [Thing.CarefreeRainbow],
    ],
    aliases: ["What Burns Beneath Frostlands"],
  },
  {
    thing: Thing.ANewCompanion,
    base: Rarity.Rare,
    members: [
      [Thing.Chixia], [Thing.Yangyang],
      [Thing.Rover],
    ],
    aliases: ["A New Companion"],
  },
  {
    thing: Thing.UtteranceOfMarvelsII,
    base: Rarity.Rare,
    members: [
      [Thing.Baizhi], [Thing.Chixia], [Thing.Yangyang],
      [Thing.Camellya],
    ],
    aliases: ["Utterance of Marvels: II"],
  },
  {
    thing: Thing.TheSacredBreezeSoOftenBreathes,
    base: Rarity.Rare,
    members: [
      [Thing.Zani], [Thing.Phrolova],
      [Thing.Rover],
    ],
    aliases: ["The Sacred Breeze So Often Breathes"],
  },
  {
    thing: Thing.VeilsOffInSunOrShadow,
    base: Rarity.Rare,
    members: [
      [Thing.Carlotta], [Thing.Phoebe], [Thing.Zani],
      [Thing.Rover],
    ],
    aliases: ["Veils Off in Sun or Shadow"],
  },
  {
    thing: Thing.WhatYesterdayWeptTodayDothSing,
    base: Rarity.Rare,
    members: [
      [Thing.Carlotta], [Thing.Brant], [Thing.Cartethyia],
      [Thing.Phoebe], [Thing.Zani], [Thing.Phrolova], [Thing.Roccia],
      [Thing.Rover],
    ],
    aliases: ["What Yesterday Wept, Today Doth Sing"],
  },
  {
    thing: Thing.ShadowOfGlory,
    base: Rarity.Rare,
    members: [
      [Thing.Lupa], [Thing.Augusta], [Thing.Buling], [Thing.Cartethyia],
      [Thing.Iuno], [Thing.Phrolova], [Thing.Cantarella], [Thing.Rover],
    ],
    aliases: ["Shadow of Glory"],
  },
  {
    thing: Thing.FlamesOfHeart,
    base: Rarity.Rare,
    members: [
      [Thing.Lupa], [Thing.Cartethyia], [Thing.Phrolova],
      [Thing.Rover],
    ],
    aliases: ["Flames of Heart"],
  },
  {
    thing: Thing.BySunsBurningHand,
    base: Rarity.Rare,
    members: [
      [Thing.Augusta], [Thing.Buling], [Thing.Iuno],
      [Thing.Rover],
    ],
    aliases: ["By Sun's Burning Hand"],
  },
  {
    thing: Thing.ByMoonsFatedLight,
    base: Rarity.Rare,
    members: [
      [Thing.Augusta], [Thing.Iuno],
      [Thing.Rover],
    ],
    aliases: ["By Moon's Fated Light"],
  },
  {
    thing: Thing.Ch2Act11DawnBreaksOnDarkTides,
    base: Rarity.Rare,
    members: [
      [Thing.Carlotta], [Thing.Encore], [Thing.Brant], [Thing.Lupa], [Thing.Galbrena],
      [Thing.Augusta], [Thing.Calcharo], [Thing.Cartethyia], [Thing.Iuno], [Thing.Ciaccona],
      [Thing.Qiuyuan], [Thing.Aalto], [Thing.Phoebe], [Thing.Zani], [Thing.Camellya],
      [Thing.Phrolova], [Thing.Cantarella], [Thing.Roccia], [Thing.Rover],
      [Thing.Camellya],
    ],
    aliases: ["Dawn Breaks on Dark Tides"],
  },
  {
    thing: Thing.StagnantDawnOnWastelands,
    base: Rarity.Rare,
    members: [
      [Thing.Buling], [Thing.Shorekeeper],
      [Thing.Chisa], [Thing.Rover],
    ],
    aliases: ["Stagnant Dawn on Wastelands"],
  },
  {
    thing: Thing.WhenTheUnknownThrums,
    base: Rarity.Rare,
    members: [
      [Thing.Shorekeeper], [Thing.Lynae],
      [Thing.Chisa], [Thing.Rover],
    ],
    aliases: ["When the Unknown Thrums"],
  },
  {
    thing: Thing.OdeToTheSecondSunrise,
    base: Rarity.Rare,
    members: [
      [Thing.Mornye], [Thing.Lynae], [Thing.LuukHerssen],
      [Thing.Rover],
    ],
    aliases: ["Ode to the Second Sunrise"],
  },
  {
    thing: Thing.TheStarThatVoyagesFar,
    base: Rarity.Rare,
    members: [
      [Thing.Lucilla], [Thing.Aemeath], [Thing.Mornye], [Thing.Sigrika],
      [Thing.LuukHerssen], [Thing.Rover],
    ],
    aliases: ["The Star That Voyages Far"],
  },
  {
    thing: Thing.TheWindBeforeTheStorm,
    base: Rarity.Rare,
    members: [
      [Thing.Sanhua], [Thing.Zhezhi], [Thing.Baizhi], [Thing.Hiyuki], [Thing.Suisui], [Thing.Lucilla], [Thing.Aemeath],
      [Thing.Mornye], [Thing.Chixia], [Thing.XiangliYao], [Thing.Yangyang],
      [Thing.Sigrika], [Thing.Jinhsi], [Thing.Lynae], [Thing.LuukHerssen],
      [Thing.Chisa], [Thing.Rover],
      [Thing.CloudRide],
    ],
    aliases: ["The Wind Before the Storm"],
  },
  // announced for 4.0 (Noisy Pixel, Dec 11)
  {
    thing: Thing.RustbonesPlaint,
    base: Rarity.Rare,
    aliases: ["Rustbone's Plaint"],
  },
  {
    thing: Thing.TheBygoneShallAlwaysReturn,
    base: Rarity.Legendary,
    members: [
      [Thing.Carlotta], [Thing.Brant], [Thing.Galbrena], [Thing.Ciaccona],
      [Thing.Phoebe], [Thing.Zani], [Thing.Cantarella], [Thing.Roccia],
      [Thing.Rover],
    ],
    aliases: ["The Bygone Shall Always Return"],
  },
  {
    thing: Thing.AStrangerInAStrangeLand,
    base: Rarity.Legendary,
    members: [
      [Thing.Carlotta], [Thing.Augusta], [Thing.Ciaccona], [Thing.Qiuyuan],
      [Thing.Phoebe], [Thing.Zani], [Thing.Cantarella], [Thing.Rover],
    ],
    aliases: ["A Stranger in a Strange Land"],
  },
  {
    thing: Thing.FlowingStarlightInTheIris,
    base: Rarity.Legendary,
    members: [
      [Thing.Chisa], [Thing.Rover],
      [Thing.Camellya],
    ],
    aliases: ["Flowing Starlight in the Iris"],
  },
  {
    thing: Thing.FromTheEchoesOfDestruction,
    base: Rarity.Legendary,
    members: [
      [Thing.Youhu], [Thing.Chixia], [Thing.Yangyang], [Thing.Aalto],
      [Thing.Shorekeeper], [Thing.Rover],
    ],
    aliases: ["From the Echoes of Destruction"],
  },
  {
    thing: Thing.GoldSuspendedInShadows,
    base: Rarity.Legendary,
    members: [
      [Thing.Lucilla], [Thing.Mornye], [Thing.Denia], [Thing.Sigrika],
      [Thing.Lynae], [Thing.LuukHerssen], [Thing.Chisa], [Thing.Rover],
      [Thing.AfterPartySmiles],
    ],
    aliases: ["Gold Suspended in Shadows", "Gold Suspended in the Shadows"],
  },
  {
    thing: Thing.StarlightsFromYesterdays,
    base: Rarity.Legendary,
    members: [
      [Thing.Hiyuki], [Thing.Lucilla], [Thing.Aemeath], [Thing.Mornye], [Thing.Denia],
      [Thing.Sigrika], [Thing.Shorekeeper], [Thing.Lynae], [Thing.LuukHerssen],
      [Thing.Rover],
      [Thing.WhereThisHeartComesFrom],
    ],
    aliases: ["Starlights from Yesterdays", "Starlight from Yesterday"],
  },
  {
    thing: Thing.XuanlingSingsStormQuelled,
    base: Rarity.Legendary,
    members: [
      [Thing.Baizhi], [Thing.Suisui], [Thing.XiangliYao], [Thing.Yangyang],
      [Thing.Qingxiao], [Thing.Jinhsi], [Thing.Rover],
      [Thing.RoverElectro, undefined, "unlocked on completing it"],
    ],
    aliases: ["Xuanling Sings, Storm Quelled"],
  },
  {
    thing: Thing.SongOfTheHeartSword,
    base: Rarity.Legendary,
    members: [
      [Thing.Suisui], [Thing.Jingran], [Thing.Hsin], [Thing.Yangyang],
      [Thing.Qingxiao], [Thing.Rover],
      [Thing.CloudVoyage], [Thing.JadieTheMightiestAutopuppet],
    ],
    aliases: ["Song of the Heart Sword"],
  },
  {
    thing: Thing.Ch4Act4SimulacrumOfTheHeart,
    base: Rarity.Legendary,
    members: [
      [Thing.Hsin], [Thing.Suoming], [Thing.Qingxiao],
      [Thing.Rover], [Thing.SimulacrumOfTheHeart],
    ],
    aliases: ["Simulacrum of the Heart"],
  },
  {
    thing: Thing.ABouquetForTomorrow,
    base: Rarity.Legendary,
    members: [
      [Thing.Lucilla], [Thing.Anna], [Thing.Yangyang], [Thing.Shorekeeper],
      [Thing.Lily], [Thing.Rover],
    ],
    aliases: ["A Bouquet for Tomorrow"],
  },
  {
    thing: Thing.ToMtFirmament,
    base: Rarity.Legendary,
    aliases: ["To Mt. Firmament", "To Mount Firmament"],
  },
  {
    thing: Thing.TheCommanderOfTime,
    base: Rarity.Legendary,
    members: [
      [Thing.Jinhsi], [Thing.Rover],
    ],
    aliases: ["The Commander of Time"],
  },
  {
    thing: Thing.AllThatSunlightTouches,
    base: Rarity.Legendary,
    members: [
      [Thing.Lucilla], [Thing.Sigrika],
      [Thing.LuukHerssen], [Thing.Rover],
    ],
    aliases: ["All That Sunlight Touches"],
  },
  {
    thing: Thing.RabbitReflectedInShades,
    base: Rarity.Legendary,
    members: [
      [Thing.Hiyuki], [Thing.Lucilla], [Thing.Denia],
      [Thing.Rover],
    ],
    aliases: ["Rabbit Reflected in Shades"],
  },
  {
    thing: Thing.WishesInTheBell,
    base: Rarity.Legendary,
    members: [[Thing.Hiyuki], [Thing.Lucilla]],
    aliases: ["Wishes in the Bell"],
  },
  {
    thing: Thing.WishesInTheBellEpilogue,
    base: Rarity.Legendary,
    members: [[Thing.Hiyuki]],
    aliases: ["Wishes in the Bell: Epilogue"],
  },
  { thing: Thing.HiddenBetweenTheWaves, base: Rarity.Legendary },
  {
    thing: Thing.BeneathAMeltingNightSky,
    base: Rarity.Legendary,
    members: [
      [Thing.Hiyuki], [Thing.Denia], [Thing.Sigrika],
      [Thing.Rover],
      [Thing.Seamless],
    ],
    aliases: ["Beneath a Melting Night Sky"],
  },
  {
    thing: Thing.WeChooseTheSky,
    base: Rarity.Legendary,
    members: [
      [Thing.Hiyuki], [Thing.Lucilla], [Thing.Aemeath], [Thing.Mornye],
      [Thing.Sigrika], [Thing.Aalto], [Thing.Lynae], [Thing.Chisa],
      [Thing.Rover],
    ],
    aliases: ["We Choose the Sky"],
  },
  {
    thing: Thing.TheChantOfUnseenTies,
    base: Rarity.Legendary,
    members: [
      [Thing.Suisui], [Thing.Yangyang],
      [Thing.Rover],
      [Thing.WindLacedFeathers],
    ],
    aliases: ["The Chant of Unseen Ties"],
  },
  {
    thing: Thing.TheNethermancersRequiem,
    base: Rarity.Legendary,
    members: [
      [Thing.Jingran], [Thing.Yinlin], [Thing.Suoming], [Thing.Qiuyuan],
      [Thing.Rover],
    ],
    aliases: ["The Nethermancer's Requiem"],
  },
  {
    thing: Thing.DreamweaversAscent,
    base: Rarity.Legendary,
    aliases: ["Dreamweaver's Ascent"],
  },
  { thing: Thing.RoadOfPilgrimage, base: Rarity.Legendary, aliases: ["Road of Pilgrimage"] },
  {
    thing: Thing.WhenTheSnowClears,
    base: Rarity.Legendary,
    members: [[Thing.Phrolova]],
    aliases: ["When the Snow Clears"],
  },
  {
    thing: Thing.TruthseekersPass,
    base: Rarity.Legendary,
    members: [
      [Thing.Changli], [Thing.Jinhsi],
      [Thing.Rover],
    ],
    aliases: ["Truthseeker's Pass"],
  },
  {
    thing: Thing.MianloongChamber,
    base: Rarity.Legendary,
    members: [
      [Thing.Jinhsi], [Thing.Rover],
    ],
    aliases: ["Mianloong Chamber"],
  },
  // the parts and segues the quest list lacked (the wiki's Main Quest page)
  { thing: Thing.Ch1Act7DawnOfSnowstorm, base: Rarity.Legendary, aliases: ["Dawn of Snowstorm"] },
  { thing: Thing.Ch1Act7MoonChasingFestivalByMoonsGrace, base: Rarity.Legendary },
  { thing: Thing.Ch1Act8LegacyOfTheLastingNight, base: Rarity.Legendary, aliases: ["Legacy of the Lasting Night"] },
  {
    thing: Thing.Ch1Act8AdvanceTowardTheFutureFromToday,
    base: Rarity.Legendary,
    aliases: ["Advance toward the Future from Today"],
  },
  { thing: Thing.Ch1Act8BeyondTheShoresEnd, base: Rarity.Legendary, aliases: ["Beyond the Shore's End"] },
  { thing: Thing.Ch2SegueEpicOfTheBlazingSun, base: Rarity.Legendary, aliases: ["Epic of the Blazing Sun"] },
  {
    thing: Thing.Ch3SegueTheFlamingRedFromTomorrow,
    base: Rarity.Legendary,
    aliases: ["The Flaming Red from Tomorrow"],
  },
  {
    thing: Thing.OldManAndTheWhaleQuest,
    name: "Ch.2 Interlude: Old Man and the Whale",
    base: Rarity.Rare,
    aliases: ["Old Man and the Whale"],
  },
];
