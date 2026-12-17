import { Group } from "../group.js";
import { things } from "../model.js";

// what kind of NPC one is, each a parent of its NPCs
export const NpcType = things(Group.NpcType, {
  // a being the kit or the Resonator's story names that acts on its own (encore.moe): a form of the Resonator
  // (Aemeath's Mech, Hsin's Moon Fox), a field, projectile or object is not one
  Companion: ["Companion", [], "Summon"],
});
