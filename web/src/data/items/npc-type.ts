import { Group } from "../group.js";
import { things } from "../model.js";

// what kind of NPC one is, each a parent of its NPCs
export const NpcType = things(Group.NpcType, {
  // a being or machine the kit or story names that acts for the Resonator, by itself or at their command; a mere
  // projectile, field or prop is not one, nor a form of the Resonator (Aemeath's Mech, Hsin's Moon Fox)
  Companion: ["Companion", [], "Summon"],
  // a Resonator you cannot play: the wiki's Resonator NPCs, or one the story gives a Forte
  ResonatorNpc: ["Resonator NPC", [], "NPC Resonator", "Non-playable Resonator"],
});
