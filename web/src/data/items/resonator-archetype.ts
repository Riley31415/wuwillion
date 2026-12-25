import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";

export const ResonatorArchetype = things(Group.ResonatorArchetype, {
  Healing: ["Healing", [], "Heal", "Heal over Time", "Healer", "Healers", "Sustain"],
  Shield: ["Shielding", [], "Shield", "Shield Stacking"],
  SpectroFrazzle: ["Spectro Frazzle", [], { note: "Rover: Spectro, Phoebe, Zani" }],
  AeroErosion: ["Aero Erosion", [], { note: "Rover: Aero, Cartethyia, Ciaccona" }],
  // how a team shares its time on field, as players name it
  Hypercarry: ["Hypercarry"],
  Quickswap: ["Quickswap", [], "Quick Swap", "QS"],
  ...rarity(Rarity.Uncommon, {
    HPDrain: ["HP Drain", [], "HP Consumption", "Self-damage", "HP Loss", "HP Cost", "Health Drain"],
  }),
  ...rarity(Rarity.Rare, {
    FusionBurst: ["Fusion Burst", [], { note: "Aemeath, Denia" }],
    HavocBane: ["Havoc Bane", [], { note: "Chisa, Yangyang: Xuanling" }],
    ElectroFlare: ["Electro Flare", [], { note: "Hsin, Buling, Rover: Electro" }],
    // its kit text calls one of its attacks a Coordinated Attack (a Resonance Chain's too); a buff to others' is not
    // one (Youhu, Jinhsi)
    HasCoordinatedAttack: ["Coordinated Attack", [], "Has a Coordinated Attack", "Coord Attack", "Coord", "Coords"],
    // the game's six (Spectro Frazzle, Aero Erosion, Havoc Bane, Fusion Burst, Electro Flare, Glacio Chafe): a
    // Resonator of one is of this too, as is one raising their max stacks
    NegativeStatus: ["Negative Status", [], { note: "Spectro Frazzle, Aero Erosion and the like" }],
    DualDPS: ["Dual DPS", [], "Dual Carry", "Double DPS", "Two DPS"],
    Unison: ["Unison", [], "Unison Response", { note: "Hsin, Suoming, Jinhsi" }],
    TuneStrain: ["Tune Strain", [], { note: "Denia, Qingxiao, Luuk Herssen, Mornye, Lynae" }],
    TuneRupture: ["Tune Rupture", [], { note: "Aemeath, Lynae, Anna, Mornye, Lucielle" }],
    EchoCasting: ["Echo Casting", [], "Echo", "Echo Damage"],
  }),
  ...rarity(Rarity.Elusive, {
    // 4.0's third branch, Anna's and Lucielle's
    TuneConcord: ["Tune Concord", [], { note: "Anna, Lucielle" }],
    TuneHack: ["Tune Hack", [], "Hacking", { note: "Rebecca, Lucy" }],
  }),
  ...rarity(Rarity.Wuwillion, {
    // the status everyone has seen since launch, a team's core only since Lucilla (3.4) and still rarely named
    GlacioChafe: ["Glacio Chafe", [], { note: "Hiyuki, Suisui, Lucilla" }],
  }),
});
