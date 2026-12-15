import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const UTILITIES: Entry[] = [
  // the Utilities menu (encore.moe's Utility items, wuthering.gg), the Glider and Flight
  {
    thing: Thing.Grapple,
    base: Rarity.Common,
    note: "pulls you to grapple points; from the first quest, First Resonance",
    aliases: ["Grappling Hook"],
  },
  {
    thing: Thing.Sensor,
    base: Rarity.Common,
    note: "scans for clues and hidden objects; from First Resonance",
  },
  { thing: Thing.Levitator, base: Rarity.Common, note: "lifts and moves objects; from First Resonance" },

  {
    thing: Thing.Glider,
    base: Rarity.Common,
    note: "glides down from heights; from the Prologue",
    aliases: ["Glide", "Gliders", "Glider Skin", "Glider Skins"],
  },
  {
    thing: Thing.Lootmapper,
    base: Rarity.Common,
    note: "finds Supply Chests and Tidal Heritage; a permit per region",
  },
  {
    thing: Thing.CasketSonar,
    base: Rarity.Rare,
    note: "finds Sonance Caskets; a permit per region, Sonar Circuits to recharge",
  },
  { thing: Thing.Camera, base: Rarity.Uncommon, note: "photo mode" },

  {
    thing: Thing.ExpeditionMotorbike,
    base: Rarity.Common,
    note: "a vehicle",
    aliases: ["Motorbike", "Bike"],
  },
  {
    thing: Thing.Flight,
    base: Rarity.Rare,
    note: "flying",
  },
  {
    thing: Thing.Waypoint,
    base: Rarity.Rare,
    note: "a Resonance Beacon you place yourself; costs a core module",
  },
  // 4.0's free mech for land, sea and air, as announced
  {
    thing: Thing.StriderMechsuit,
    base: Rarity.Rare,
    note: "a mech for land, sea and air",
    aliases: ["Mechsuit", "Mech"],
  },

  {
    thing: Thing.Projector,
    base: Rarity.Elusive,
    note: "projects an Echo to solve puzzles, Lahai-Roi's above all",
  },

  {
    thing: Thing.UltrasonicPulseChip,
    base: Rarity.Elusive,
    note: "a quest item that clears the mud of Whining Aix's Mire",
  },

  { thing: Thing.InscriptionDevice, base: Rarity.Wuwillion, note: "leaves Memos for other players" },
  // the wiki's Utilities page: standard, motorbike and quest-region special utilities
  { thing: Thing.TransformationCuddleWuddle, base: Rarity.Rare, aliases: ["Cuddle Wuddle"] },
  { thing: Thing.TransformationLottieLost, base: Rarity.Elusive },
  { thing: Thing.HoverdroidShooter, base: Rarity.Elusive },
  { thing: Thing.AutopilotMode, base: Rarity.Elusive, aliases: ["Motorbike Auto Parking"] },
  { thing: Thing.MontelliClearanceModule, base: Rarity.Elusive },
  { thing: Thing.ZoomCamera, base: Rarity.Elusive },
  { thing: Thing.QuickhackModule, base: Rarity.Elusive },
  { thing: Thing.TraceScale, base: Rarity.Elusive },
  { thing: Thing.OrigamiConstruct, base: Rarity.Elusive },
  { thing: Thing.CopperMirrorOfTruth, base: Rarity.Elusive },
  { thing: Thing.ActivatedChronoSign, base: Rarity.Elusive },
  { thing: Thing.WiltingReverberation, base: Rarity.Elusive },
];
