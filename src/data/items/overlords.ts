import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const OVERLORDS: Entry[] = [
  // every Overlord and Calamity class echo (encore.moe and nanoka's echo data), a Phantom skin and a Nightmare form
  // each their own answer, a Reminiscence under its boss
  {
    thing: Thing.Crownless,
    base: Rarity.Common,
    members: [[Thing.PhantomCrownless]],
    aliases: ["Phantom: Crownless"],
  },
  {
    thing: Thing.NightmareCrownless,
    base: Rarity.Common,
    members: [[Thing.PhantomNightmareCrownless]],
    aliases: ["Crownless", "Phantom: Nightmare Crownless"],
  },
  {
    thing: Thing.TempestMephis,
    base: Rarity.Common,
  },
  {
    thing: Thing.NightmareTempestMephis,
    base: Rarity.Common,
    aliases: ["Tempest Mephis"],
  },
  {
    thing: Thing.ThunderingMephis,
    base: Rarity.Common,
    members: [[Thing.PhantomThunderingMephis]],
    aliases: ["Phantom: Thundering Mephis"],
  },
  {
    thing: Thing.NightmareThunderingMephis,
    base: Rarity.Common,
    aliases: ["Thundering Mephis"],
  },
  {
    thing: Thing.InfernoRider,
    base: Rarity.Common,
    members: [[Thing.PhantomInfernoRider]],
    aliases: ["Phantom: Inferno Rider"],
  },
  {
    thing: Thing.NightmareInfernoRider,
    base: Rarity.Common,
    members: [[Thing.PhantomNightmareInfernoRider]],
    aliases: ["Inferno Rider", "Phantom: Nightmare Inferno Rider"],
  },
  {
    thing: Thing.ImpermanenceHeron,
    base: Rarity.Common,
    members: [[Thing.PhantomImpermanenceHeron]],
    aliases: ["Phantom: Impermanence Heron", "Heron"],
  },
  {
    thing: Thing.NightmareImpermanenceHeron,
    base: Rarity.Common,
    aliases: ["Impermanence Heron"],
  },
  {
    thing: Thing.FeilianBeringal,
    base: Rarity.Common,
    members: [[Thing.PhantomFeilianBeringal]],
    aliases: ["Phantom: Feilian Beringal", "Feilian"],
  },
  {
    thing: Thing.NightmareFeilianBeringal,
    base: Rarity.Common,
    aliases: ["Feilian Beringal"],
  },
  {
    thing: Thing.BellBorneGeochelone,
    base: Rarity.Common,
    members: [[Thing.MonumentBell]],
    aliases: ["Geochelone", "Bell-Borne"],
  },
  {
    thing: Thing.Dreamless,
    base: Rarity.Common,
    members: [[Thing.PhantomDreamless], [Thing.DreamlessFeather]],
    aliases: ["Phantom: Dreamless"],
  },
  {
    thing: Thing.Jue,
    base: Rarity.Common,
    members: [[Thing.SentinelsDagger]],
    aliases: ["Jue"],
  },
  {
    thing: Thing.Hecate,
    base: Rarity.Common,
    members: [
      [Thing.Phrolova], [Thing.TheNetherworldsStare],
    ],
  },
  // it transforms you, where plain Hecate does not
  {
    thing: Thing.NightmareHecate,
    base: Rarity.Common,
    aliases: ["Hecate"],
  },

  // the glowing firefly every Hologram climber fought, by a name no one can bring to mind
  {
    thing: Thing.LampylumenMyriad,
    base: Rarity.Rare,
  },
  {
    thing: Thing.NightmareLampylumenMyriad,
    base: Rarity.Rare,
    aliases: ["Lampylumen Myriad"],
  },
  {
    thing: Thing.MourningAix,
    base: Rarity.Rare,
    members: [[Thing.PhantomMourningAix]],
    aliases: ["Phantom: Mourning Aix"],
  },
  {
    thing: Thing.NightmareMourningAix,
    base: Rarity.Rare,
    members: [[Thing.PhantomNightmareMourningAix]],
    aliases: ["Mourning Aix", "Phantom: Nightmare Mourning Aix"],
  },
  {
    thing: Thing.FallacyOfNoReturn,
    base: Rarity.Common,
    members: [[Thing.PhantomFallacyOfNoReturn]],
    aliases: ["Phantom: Fallacy of No Return"],
  },
  {
    thing: Thing.Lorelei,
    base: Rarity.Uncommon,
    members: [[Thing.PhantomLorelei]],
    aliases: ["Phantom: Lorelei"],
  },
  {
    thing: Thing.SentryConstruct,
    base: Rarity.Common,
    members: [[Thing.PhantomSentryConstruct]],
    aliases: ["Phantom: Sentry Construct"],
  },
  {
    thing: Thing.DragonOfDirge,
    base: Rarity.Common,
  },
  {
    thing: Thing.TheFalseSovereign,
    base: Rarity.Common,
    members: [[Thing.PhantomTheFalseSovereign]],
    aliases: ["False Sovereign", "Phantom: The False Sovereign"],
  },
  {
    thing: Thing.LadyOfTheSea,
    base: Rarity.Rare,
  },
  {
    thing: Thing.LionessOfGlory,
    base: Rarity.Common,
  },
  {
    thing: Thing.Fleurdelys,
    base: Rarity.Uncommon,
    members: [[Thing.WhenIrisesBloom]],
    aliases: ["Reminiscence: Fleurdelys"],
  },
  {
    thing: Thing.ThrenodianLeviathan,
    base: Rarity.Rare,
    members: [[Thing.CurseOfTheAbyss]],
    aliases: ["Leviathan", "Reminiscence: Threnodian - Leviathan"],
  },
  {
    thing: Thing.NightmareAdamSmasher,
    base: Rarity.Rare,
    note: "Cyberpunk collab",
    aliases: ["Adam Smasher", "Reminiscence - Nightmare: Adam Smasher"],
  },

  {
    thing: Thing.Fenrico,
    base: Rarity.Common,
    aliases: ["Reminiscence: Fenrico"],
  },
  {
    thing: Thing.Hyvatia,
    base: Rarity.Rare,
  },
  {
    thing: Thing.ReactorHusk,
    base: Rarity.Rare,
    members: [[Thing.PhantomReactorHusk]],
    aliases: ["Phantom: Reactor Husk"],
  },
  {
    thing: Thing.NamelessExplorer,
    base: Rarity.Rare,
  },
  {
    thing: Thing.Sigillum,
    base: Rarity.Legendary,
    members: [[Thing.PhantomSigillum], [Thing.GoldInMemory]],
    aliases: ["Phantom: Sigillum"],
  },
  {
    thing: Thing.SuhsinTheInevitable,
    base: Rarity.Rare,
    members: [[Thing.RemnantOfTheWheel]],
    aliases: ["Suhsin", "Reminiscence: Suhsin the Inevitable"],
  },
  {
    thing: Thing.ThousandPuppetPavilion,
    base: Rarity.Rare,
    members: [[Thing.SkywardGlazedHeart]],
  },

  {
    thing: Thing.MyriadSnareRustfireChassis,
    base: Rarity.Legendary,
    members: [[Thing.PhantomMyriadSnareRustfireChassis]],
    aliases: ["Rustfire Chassis", "Phantom: Myriad Snare: Rustfire Chassis", "Myriad Snare"],
  },
  {
    thing: Thing.CalamityEffigy,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.ThrenodianVoidborneConstruct,
    base: Rarity.Legendary,
    aliases: ["Voidborne Construct", "Reminiscence: Threnodian - Voidborne Construct"],
  },

  {
    thing: Thing.NightmareKelpie,
    base: Rarity.Legendary,
    aliases: ["Kelpie"],
  },

  // 4.0's (game8's Version 4.0 page: both 4 Cost Overlords), their sets and traits not yet shown
  { thing: Thing.Ceto, base: Rarity.Legendary },
  { thing: Thing.Polemos, base: Rarity.Legendary },

  // the launch Overlord everyone fought once, whose Lingering Tunes echo no one equips
  {
    thing: Thing.MechAbomination,
    base: Rarity.Wuwillion,
  },
  // Denia's boss: the Resonator is her own answer
  {
    thing: Thing.DeniaEnemy, name: "Denia",
    base: Rarity.Common,
    members: [[Thing.WeWhoQuestion]],
    aliases: ["Reminiscence: Denia"],
  },
];
