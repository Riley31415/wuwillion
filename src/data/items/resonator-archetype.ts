import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";

export const ResonatorArchetype = things(Group.ResonatorArchetype, {
  Healing: ["Healing", [], "Heal", "Heal over Time"],
  Shield: ["Shielding", [], "Shield", "Shield Stacking"],
  SpectroFrazzle: ["Spectro Frazzle"],
  AeroErosion: ["Aero Erosion"],
  // how a team shares its time on field, as players name it
  Hypercarry: ["Hypercarry"],
  Quickswap: ["Quickswap", [], "Quick Swap"],
  ...rarity(Rarity.Uncommon, {
    HPDrain: ["HP Drain", [], "HP Consumption", "Self-damage"],
  }),
  ...rarity(Rarity.Rare, {
    // its kit text calls one of its attacks a Coordinated Attack (a Resonance Chain's too); a buff to others' is not
    // one (Youhu, Jinhsi)
    HasCoordinatedAttack: ["Coordinated Attack", [], "Has a Coordinated Attack", "Coord Attack", "Coord", "Coords"],
    // the game's six (Spectro Frazzle, Aero Erosion, Havoc Bane, Fusion Burst, Electro Flare, Glacio Chafe): a
    // Resonator of one is of this too, as is one raising their max stacks
    NegativeStatus: ["Negative Status"],
    DualDPS: ["Dual DPS", [], "Dual Carry"],
    Unison: ["Unison", [], "Unison Response"],
    TuneStrain: ["Tune Strain"],
    TuneRupture: ["Tune Rupture"],
    EchoCasting: ["Echo Casting", [], "Echo"],
  }),
  ...rarity(Rarity.Elusive, {
    // 4.0's third branch, Anna's and Lucielle's
    TuneConcord: ["Tune Concord"],
    HavocBane: ["Havoc Bane"],
    FusionBurst: ["Fusion Burst"],
    ElectroFlare: ["Electro Flare"],
    TuneHack: ["Tune Hack"],
  }),
  ...rarity(Rarity.Wuwillion, {
    // the status everyone has seen since launch, a team's core only since Lucilla (3.4) and still rarely named
    GlacioChafe: ["Glacio Chafe"],
  }),
});
