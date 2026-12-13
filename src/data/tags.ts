import { Element } from "./answers/elements.js";
import { Action } from "./answers/actions.js";
import { ActionType } from "./answers/action-types.js";
import { KitRestriction } from "./answers/kit-restrictions.js";
import { WeaponType } from "./answers/weapon-types.js";
import { WeaponTag } from "./answers/weapon-tags.js";
import { Weapon } from "./answers/weapons.js";
import { Sonata } from "./answers/sonatas.js";
import { OutroEffect } from "./answers/outros.js";
import { EchoClass } from "./answers/echo-classes.js";
import { EnemyClass } from "./answers/enemy-classes.js";
import { EchoTrait } from "./answers/echo-traits.js";
import { ResonatorTrait } from "./answers/resonator-traits.js";
import { MotionValue } from "./answers/motion-values.js";
import { CharacterTrait } from "./answers/character-traits.js";
import { Faction } from "./answers/affiliations.js";
import { Model } from "./answers/models.js";
import { Resonator } from "./answers/resonators.js";
import { OriginRegion } from "./answers/origin-regions.js";
import { LivingRegion } from "./answers/living-regions.js";
import { MapRegion } from "./answers/map-regions.js";
import { Version } from "./answers/version-numbers.js";
import { WastesToken } from "./answers/wastes-tokens.js";
import { TowerSeason } from "./answers/tower-seasons.js";
import { WastesSeason } from "./answers/wastes-seasons.js";
import { MatrixVersion } from "./answers/matrix-versions.js";
import { EventType } from "./answers/event-types.js";
import { MaterialType } from "./answers/material-types.js";
import { Country } from "./answers/countries.js";
import { Cost } from "./answers/costs.js";
import { DamageType } from "./answers/damage-types.js";
import { Debuff } from "./answers/debuffs.js";
import { ResonatorStat } from "./answers/resonator-stats.js";
import { EnemyStat } from "./answers/enemy-stats.js";
import { GameEvent } from "./answers/game-events.js";
import { CompanionQuest } from "./answers/companion-quests.js";
import { DailyQuest } from "./answers/daily-quests.js";
import { MainQuest } from "./answers/main-quests.js";
import { Album } from "./answers/albums.js";
import { Song } from "./answers/songs.js";
import { GameMode } from "./answers/game-modes.js";
import { Subregion } from "./answers/subregions.js";
import { Currency } from "./answers/currencies.js";
import { Utility } from "./answers/utilities.js";
import { Craftable } from "./answers/craftables.js";
import { Food } from "./answers/foods.js";
import { Ingredient } from "./answers/ingredients.js";
import { Collab } from "./answers/collabs.js";
import { Npc } from "./answers/npcs.js";
import { Organization } from "./answers/organizations.js";
import { Collectable } from "./answers/collectables.js";
import { Critter } from "./answers/critters.js";
import { Minigame } from "./answers/minigames.js";
import { Puzzle } from "./answers/puzzles.js";
import { Material } from "./answers/materials.js";
import { Domain } from "./answers/domains.js";
import { Skin } from "./answers/skins.js";
import { Accessory } from "./answers/accessories.js";
import { AlternateForm } from "./answers/alternate-forms.js";
import { WeaponProjection } from "./answers/weapon-projections.js";
import { GliderSkin } from "./answers/glider-skins.js";
import { BikeChassis } from "./answers/bike-chassis.js";
import { BikeAccessory } from "./answers/bike-accessories.js";
import { GarageTheme } from "./answers/garage-themes.js";
import { BikeLivery } from "./answers/bike-liveries.js";
import { Sticker } from "./answers/stickers.js";
import { Avatar } from "./answers/avatars.js";
import { PhotoMode } from "./answers/photo-mode.js";
import { Instrument } from "./answers/instruments.js";
import { DefaultOutfit } from "./answers/default-outfits.js";
import { Purchase } from "./answers/purchases.js";
import { Banner } from "./answers/banners.js";
import { Passive } from "./answers/passives.js";
import { VersionTitle } from "./answers/versions.js";
import { Companion } from "./answers/companions.js";
import { Enemy } from "./answers/enemies.js";

// Every fact an answer can carry, as a tag of one family: groups pick answers by them, and an answer's
// explanation is built from them. Each family lives in src/data/answers/ with its answers; a tag's value is how
// it reads, and no two families share a value.

/** every family of tags, by name (the dev menu lists them) */
export const TAG_FAMILIES = {
  Element, WeaponType, WeaponTag, Weapon, Sonata, Action, ActionType, KitRestriction, OutroEffect, EchoClass,
  EnemyClass, EchoTrait, ResonatorTrait, MotionValue, CharacterTrait, Faction, Model, Resonator, OriginRegion,
  LivingRegion, MapRegion, Version, WastesToken, TowerSeason, WastesSeason, MatrixVersion, EventType,
  MaterialType, Country, Cost, DamageType, Debuff, ResonatorStat, EnemyStat, GameEvent, MainQuest,
  CompanionQuest, DailyQuest, Song, Album, GameMode, Subregion, Currency, Utility, Craftable, Food, Ingredient,
  Collab, Npc, Organization, Collectable, Critter, Puzzle, Minigame, Material, Domain, Skin, Accessory, AlternateForm,
  WeaponProjection, GliderSkin, BikeChassis, BikeAccessory, GarageTheme, BikeLivery, Sticker, Avatar, PhotoMode,
  Instrument, DefaultOutfit,
  Purchase, Banner, Passive, VersionTitle, Companion, Enemy,
} as const;
const ENUMS = Object.values(TAG_FAMILIES);
export type TagFamily = (typeof TAG_FAMILIES)[keyof typeof TAG_FAMILIES];

export type Tag = Element | WeaponType | WeaponTag | Weapon | Sonata | Action | ActionType | KitRestriction |
  OutroEffect | EchoClass | EnemyClass | EchoTrait | ResonatorTrait | MotionValue | CharacterTrait | Faction | Model |
  Resonator | OriginRegion | LivingRegion | MapRegion | Version |
  WastesToken | TowerSeason | WastesSeason | MatrixVersion | EventType |
  MaterialType | Country | Cost | DamageType | Debuff |
  ResonatorStat | EnemyStat | GameEvent | MainQuest | CompanionQuest | DailyQuest | Song | Album | GameMode |
  Subregion |
  Currency | Utility |
  Craftable | Food | Ingredient | Collab | Npc | Organization | Collectable | Critter | Puzzle | Minigame |
  Material | Domain | Skin | Accessory | AlternateForm | WeaponProjection | GliderSkin | BikeChassis | BikeAccessory |
  GarageTheme | BikeLivery | Sticker | Avatar | PhotoMode | Instrument | DefaultOutfit |
  Purchase | Banner | Passive | VersionTitle | Companion | Enemy;

// a tag family's name as it reads ("Resonance Liberation")
export const FAMILY_NAMES = new Map<object, string>(
  Object.entries(TAG_FAMILIES).map(([name, family]) => [family, name.replace(/(?<=[a-z])(?=[A-Z])/g, " ")]));
/** each tag's enums: a value may be in several (Healing is a damage type and a mechanic, each its own answer) */
export const ENUMS_OF = new Map<string, object[]>();
for (const e of ENUMS) {
  for (const tag of Object.values(e) as string[]) ENUMS_OF.set(tag, [...(ENUMS_OF.get(tag) ?? []), e]);
}
