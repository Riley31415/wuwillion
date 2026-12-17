import { Group } from "../group.js";
import { things } from "../model.js";

// each Resonator's Attribute (its element), owning the Resonators of it
// the body a model is built on, owning the Resonators built on it; a form on a body of its own is noted
// a Resonator's stars in the game (encore.moe's QualityId), each owning its Resonators
// what a Resonator has or is, more than one may apply, each owning its Resonators
export const ResonatorType = things(Group.ResonatorType, {
  Glacio: ["Glacio"],
  Fusion: ["Fusion"],
  Electro: ["Electro"],
  Aero: ["Aero"],
  Spectro: ["Spectro"],
  Havoc: ["Havoc"],
  FourStarResonator: ["4★ Resonator", [], "4 Star Resonator", "4-star Resonator"],
  FiveStarResonator: ["5★ Resonator", [], "5 Star Resonator", "5-star Resonator"],
  // in the standard Convene's 5★ pool, as against a limited banner's
  StandardFiveStarResonator: ["Standard 5★ Resonator"],
  FemaleS: ["Female S model"],
  FemaleMS: ["Female MS model"],
  FemaleM: ["Female M model"],
  FemaleXL: ["Female XL model"],
  FemaleZ: ["Female Z model"],
  FemaleZ2: ["Female Z2 model"],
  MaleS: ["Male S model"],
  MaleM: ["Male M model"],
  MaleXL: ["Male XL model"],
  // its kit moves it a way of its own (encore.moe's EN skills, Inherent Skills included): flight, gliding, swinging,
  // water-walking, skating, sprinting, stamina and collecting
  ExplorationMechanic: ["Exploration Mechanic"],
  // by the game's own word: a Resonator profile or story text
  Centenarian: ["At least 100 years old"],
});
