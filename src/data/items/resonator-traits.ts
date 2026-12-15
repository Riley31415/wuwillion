import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// what a Resonator has or is, more than one may apply, each owning its Resonators
export const RESONATOR_TRAITS: Entry[] = [
  // its kit moves it a way of its own (encore.moe's EN skills, Inherent Skills included): flight, gliding, swinging,
  // water-walking, skating, sprinting, stamina and collecting
  {
    thing: Thing.ExplorationMechanic,
    members: [
      [Thing.Carlotta, undefined, "-20% flight stamina for the active Resonator"],
      [Thing.Hiyuki, undefined, "Unique Dodge"],
      [Thing.Lucilla, undefined, "her camera marks and gathers collectibles"],
      [Thing.Brant, undefined, "swings on his grapple"],
      [Thing.Lupa, undefined, "breaks into a Sprint after 2.5s of dashing"],
      [Thing.Aemeath, undefined, "soars with Starflux Thrust in her Mech form"],
      [Thing.Mornye, undefined, "flies in Wide Field Observation Mode"], [Thing.Galbrena, undefined, "Unique Dodge"],
      [Thing.Jingran, undefined, "Unique Dodge"],
      [Thing.Augusta, undefined, "walks on water without stamina in Sworn Allegiance"],
      [Thing.Rebecca, undefined, "Unique Dodge"],
      [Thing.Hsin, undefined, "sneaks as the Moon Fox; walks on water and air in Illumining Form"],
      [Thing.Cartethyia, undefined, "walks on water and in mid-air as Fleurdelys"],
      [Thing.Iuno, undefined, "Meandering through the air in Lunar Cycle"],
      [Thing.Qiuyuan, undefined, "dashes through the air when no enemies are near"],
      [Thing.Qingxiao, undefined, "Sword Flight and Sword Glide"],
      [Thing.Aalto, undefined, "faster Mistcloak Dash that restores stamina"],
      [Thing.Shorekeeper, undefined, "auto-collects nearby plants in Unbound Form"],
      [Thing.Phoebe, undefined, "rides her staff through the air"],
      [Thing.Lynae, undefined, "roller-skates faster than running in Kaleidoscopic Parade"],
      [Thing.LuukHerssen, undefined, "stays airborne with Radiant Reave"],
      [Thing.Camellya, undefined, "hangs suspended on her vines"],
      [Thing.Chisa, undefined, "glides on her chainsaw with Lifethread - Glide"],
      [Thing.Cantarella, undefined, "faster, cheaper swimming"],
    ],
  },
  // its kit text calls one of its attacks a Coordinated Attack (a Resonance Chain's too); a buff to others' is not
  // one (Youhu, Jinhsi)
  {
    thing: Thing.HasACoordinatedAttack,
    members: [
      [Thing.Zhezhi, undefined, "Inklit Spirits from her Liberation Living Canvas"],
      [Thing.Baizhi, Rarity.Wuwillion, "You'tan's Remnant Entities from her Liberation"],
      [Thing.Mortefi, undefined, "Marcato in his Liberation's Burning Rhapsody"],
      [Thing.Yinlin, undefined, "Judgement Strike on her Punishment Mark"],
      [Thing.Yuanwu, undefined, "his Skill's Thunder Wedge"],
      [Thing.Calcharo, undefined, "S6: two Phantoms with Death Messenger"],
      [Thing.Hsin, undefined, "Soaring Pillars from her Liberation's Edict"],
      [Thing.Suoming, undefined, "Thunder Crests on her Outro, with Unison from her Liberation"],
      [Thing.Jiyan, undefined, "his Outro Discipline's lance"],
      [Thing.Verina, undefined, "her Liberation's Photosynthesis Mark (S6: one in Starflower Blooms)"],
      [Thing.Cantarella, undefined, "Dreamweavers from her Liberation; Phantom Sting Stage 3 and Tidal Surge"],
    ],
  },
  // by the game's own word: a Resonator profile or story text
  {
    thing: Thing.Centenarian,
    members: [
      [Thing.Hiyuki, undefined, "Miko of Flaming Sakura for a century"],
      [Thing.Hsin, undefined, "a few centuries among the living"],
      [Thing.Suoming, undefined, "Intendant for over a century"],
      [Thing.Qingxiao, undefined, "just over two hundred years since the Fortress and Gorges War"],
      [Thing.Shorekeeper, undefined, "has tried for millennia to break the Lament's cycle"],
      [Thing.Camellya, undefined, "a few hundred years at the Black Shores with Rover"],
      [Thing.Phrolova, undefined, "stopped aging at her Awakening; a promise made long, long ago"],
      [Thing.Rover, undefined, "hundreds of years without aging (Jinhsi, Clashing Blades)"],
    ],
  },
];
