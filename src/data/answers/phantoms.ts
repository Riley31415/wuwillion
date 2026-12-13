import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { EchoTrait } from "./echo-traits.js";
import { Enemy } from "./enemies.js";
import { Version } from "./version-numbers.js";

export const PHANTOMS: Answer[] = [
  // a "Phantom: X" skin of an echo or of its Nightmare form, its base echo's name an alias
  {
    name: Enemy.PhantomGulpuff,
    base: Rarity.Uncommon,
    tags: [[EchoTrait.Phantom], [Version.V1_3]],
    aliases: ["Gulpuff"],
  },
  {
    name: Enemy.PhantomHoartoise,
    base: Rarity.Common,
    tags: [[EchoTrait.Phantom], [Version.V1_0]],
    aliases: ["Hoartoise"],
  },
  {
    name: Enemy.PhantomClangBang,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V1_1]],
    aliases: ["Clang Bang"],
  },
  {
    name: Enemy.PhantomFaeIgnis,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V2_4]],
    aliases: ["Fae Ignis"],
  },
  {
    name: Enemy.PhantomNimbusWraith,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V2_3]],
    aliases: ["Nimbus Wraith"],
  },
  {
    name: Enemy.PhantomChestMimic,
    base: Rarity.Wuwillion,
    tags: [[EchoTrait.Phantom], [Version.V2_3]],
    aliases: ["Chest Mimic"],
  },
  {
    name: Enemy.PhantomDiggyDuggy,
    base: Rarity.Legendary,
    tags: [[EchoTrait.Phantom], [Version.V2_0]],
    aliases: ["Diggy Duggy"],
  },
  {
    name: Enemy.PhantomZipZap,
    base: Rarity.Legendary,
    tags: [[EchoTrait.Phantom], [Version.V3_1]],
    aliases: ["Zip Zap"],
  },
  {
    name: Enemy.PhantomIceglintDancer,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V3_1]],
    aliases: ["Iceglint Dancer"],
  },
  {
    name: Enemy.PhantomSmiter,
    base: Rarity.Legendary,
    tags: [[EchoTrait.Phantom], [Version.V3_5]],
    aliases: ["Smiter"],
  },
  {
    name: Enemy.PhantomSmolder,
    base: Rarity.Legendary,
    tags: [[EchoTrait.Phantom], [Version.V3_7]],
    aliases: ["Smolder"],
  },
  {
    name: Enemy.PhantomRocksteadyGuardian,
    base: Rarity.Common,
    tags: [[EchoTrait.Phantom], [Version.V1_0]],
    aliases: ["Rocksteady Guardian"],
  },
  {
    name: Enemy.PhantomChopChop,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V3_0]],
    aliases: ["Chop Chop"],
  },
  {
    name: Enemy.PhantomLumiscaleConstruct,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V1_3]],
    aliases: ["Lumiscale Construct"],
  },
  {
    name: Enemy.PhantomCapitaneus,
    base: Rarity.Legendary,
    tags: [[EchoTrait.Phantom], [Version.V2_2]],
    aliases: ["Capitaneus"],
  },
  {
    name: Enemy.PhantomLightcrusher,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V1_1]],
    aliases: ["Lightcrusher"],
  },
  {
    name: Enemy.PhantomKerasaur,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V2_6]],
    aliases: ["Kerasaur"],
  },
  {
    name: Enemy.PhantomTwinNovaNebulousCannon,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V3_0]],
    aliases: ["Twin Nova: Nebulous Cannon", "Nebulous Cannon"],
  },
  {
    name: Enemy.PhantomTwinNovaCollapsarBlade,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V3_0]],
    aliases: ["Twin Nova: Collapsar Blade", "Collapsar Blade"],
  },
  {
    name: Enemy.PhantomGlommoth,
    base: Rarity.Legendary,
    tags: [[EchoTrait.Phantom], [Version.V3_4]],
    aliases: ["Glommoth"],
  },
  {
    name: Enemy.PhantomQuestlessKnight,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V2_0]],
    aliases: ["Questless Knight"],
  },
  {
    name: Enemy.PhantomVitreumDancer,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V2_0]],
    aliases: ["Vitreum Dancer"],
  },
  {
    name: Enemy.PhantomCuddleWuddle,
    base: Rarity.Legendary,
    tags: [[EchoTrait.Phantom], [Version.V2_4]],
    aliases: ["Cuddle Wuddle"],
  },
  {
    name: Enemy.PhantomForbiddenBastion,
    base: Rarity.Legendary,
    tags: [[EchoTrait.Phantom], [Version.V3_5]],
    aliases: ["Forbidden Bastion"],
  },
  {
    name: Enemy.PhantomSkywatchLancer,
    base: Rarity.Legendary,
    tags: [[EchoTrait.Phantom], [Version.V3_7]],
    aliases: ["Skywatch Lancer"],
  },
  {
    name: Enemy.PhantomKronaclaw,
    base: Rarity.Legendary,
    tags: [[EchoTrait.Phantom], [Version.V3_3]],
    aliases: ["Reminiscence: Kronaclaw", "Kronaclaw"],
  },
  {
    name: Enemy.PhantomCrownless,
    base: Rarity.Common,
    tags: [[EchoTrait.Phantom], [Version.V2_3]],
    aliases: ["Crownless", "Phantom: Nightmare Crownless"],
  },
  {
    name: Enemy.PhantomThunderingMephis,
    base: Rarity.Common,
    tags: [[EchoTrait.Phantom], [Version.V1_0]],
    aliases: ["Thundering Mephis"],
  },
  {
    name: Enemy.PhantomInfernoRider,
    base: Rarity.Common,
    tags: [[EchoTrait.Phantom], [Version.V1_4]],
    aliases: ["Inferno Rider", "Phantom: Nightmare Inferno Rider"],
  },
  {
    name: Enemy.PhantomImpermanenceHeron,
    base: Rarity.Common,
    tags: [[EchoTrait.Phantom], [Version.V1_0]],
    aliases: ["Impermanence Heron", "Heron"],
  },
  {
    name: Enemy.PhantomFeilianBeringal,
    base: Rarity.Common,
    tags: [[EchoTrait.Phantom], [Version.V1_0]],
    aliases: ["Feilian Beringal", "Feilian"],
  },
  {
    name: Enemy.PhantomDreamless,
    base: Rarity.Common,
    tags: [[EchoTrait.Phantom], [Version.V1_2]],
    aliases: ["Dreamless"],
  },
  {
    name: Enemy.PhantomMourningAix,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V1_0]],
    aliases: ["Mourning Aix"],
  },
  {
    name: Enemy.PhantomFallacyOfNoReturn,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V2_6]],
    aliases: ["Fallacy of No Return"],
  },
  { name: Enemy.PhantomLorelei, base: Rarity.Rare, tags: [[EchoTrait.Phantom], [Version.V2_1]], aliases: ["Lorelei"] },
  {
    name: Enemy.PhantomSentryConstruct,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V2_0]],
    aliases: ["Sentry Construct"],
  },
  {
    name: Enemy.PhantomTheFalseSovereign,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V2_8]],
    aliases: ["The False Sovereign", "False Sovereign"],
  },
  {
    name: Enemy.PhantomReactorHusk,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V3_3]],
    aliases: ["Reactor Husk"],
  },
  {
    name: Enemy.PhantomSigillum,
    base: Rarity.Rare,
    tags: [[EchoTrait.Phantom], [Version.V3_1]],
    aliases: ["Sigillum"],
  },
  {
    name: Enemy.PhantomMyriadSnareRustfireChassis,
    base: Rarity.Legendary,
    tags: [[EchoTrait.Phantom], [Version.V3_6]],
    aliases: ["Myriad Snare: Rustfire Chassis", "Rustfire Chassis", "Myriad Snare"],
  },
];
