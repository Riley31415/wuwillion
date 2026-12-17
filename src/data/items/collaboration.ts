import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { Version } from "./version.js";

export const Collaboration = things(Group.Collaboration, {
  // Partners, each checked against an announcement or news (Inven Global, Famitsu, 4Gamer, Razer, pocketgamer.biz),
  // a note names the one country it ran in; one in the game or sold worldwide has none
  CyberpunkEdgerunners: ["Cyberpunk: Edgerunners", [], "Cyberpunk 2077", "CD Projekt Red", "CDPR", "Cyberpunk",
    "Edgerunners", { note: "3.4: Lucy and Rebecca playable, the Night City region and event, a collab Convene" }],
  Persona: ["Persona", [], "Persona 5 Royal", "P5R", "Persona 3 Reload", "P3R", "Persona 5", "Persona 3",
    { note: "3.0's Persona Sonic event: P5R and P3R motorbike stickers, radio songs; 3.2: paid liveries, songs" }],
  SonicTheHedgehog: ["Sonic the Hedgehog", [Version.V3_0], "Sonic",
    { note: "3.0's Persona Sonic event: Sonic and Shadow motorbike stickers, radio songs" }],
  ResidentEvil: ["Resident Evil", [], { note: "3.3 anniversary: a motorbike sticker" }],
  AngryBirds: ["Angry Birds", [], { note: "3.3 anniversary: a motorbike sticker" }],
  ...rarity(Rarity.Uncommon, {
    KFC: ["KFC", [], "Kentucky Fried Chicken",
      { note: "CN only; meals with a code for the Wuther as One motorbike livery" }],
    PizzaHut: ["Pizza Hut", [],
      { note: "JP only; a Christmas pizza of Lynae, Chisa, Suoming and Hsin with a code for in-game items" }],
  }),
  ...rarity(Rarity.Rare, {
    Razer: ["Razer", [], { note: "Denia keyboard, mouse, mat and chair, each with an in-game sigil" }],
    MuseDash: ["Muse Dash", [], { note: "3.2's Soar to the Beat: Muse Dash songs here, Wuthering Waves songs there" }],
    Haikyu: ["Haikyu!!", [], "Haikyuu", { note: "3.3: Hinata and Kageyama motorbike stickers" }],
    KaijuNo8: ["Kaiju No. 8", [], { note: "3.3: Kaiju No. 8 and Soshiro Hoshina motorbike stickers" }],
    RedMagic: ["RedMagic", [], { note: "CN only; Camellya and Chisa editions of its gaming phones" }],
    Pragmata: ["Pragmata", [], { note: "3.3 anniversary: a motorbike sticker" }],
    RidersRepublic: ["Riders Republic", [], { note: "3.3 anniversary: a motorbike sticker" }],
    Lawson: ["Lawson", [],
      { note: "JP only; character snacks, clear folders and stands, the A Fleeting Encounter motorbike sticker" }],
    MOONDROP: ["MOONDROP", [], { note: "CN and JP only; Rover earphones with Rover voice prompts" }],
  }),
  ...rarity(Rarity.Elusive, {
    Dominos: ["Domino's", [], { note: "KR only; a pizza deal with merchandise and in-game items" }],
    PIZZALA: ["PIZZA-LA", [], { note: "JP only; a collab pizza set with goods, May to June 2026" }],
    SamsungGalaxy: ["Samsung Galaxy", [], "Samsung",
      { note: "KR only; Aalto in the Bixby assistant, a Chixia Galaxy S26 Ultra accessory edition and store pop-up" }],
    MUSINSA: ["MUSINSA", [], { note: "KR only; Wuthering Waves apparel and accessories" }],
    LotteCinema: ["Lotte Cinema", [], "Lotte",
      { note: "KR only; combo meals with merchandise at 20 cinemas, a Cinema Week pop-up" }],
    // the 3.5 special program's (Inven Global), and China's tea shops (game8)
    EscapeFromDuckovCollaboration: ["Escape from Duckov", [], "Duckov"],
    HeyDolls: ["Hey Dolls", [], { note: "mini-figures of Echoes" }],
    CoCo: ["CoCo", [], "CoCo Fresh Tea", { note: "China" }],
    NaixueTea: ["Naixue Tea", [], "Nayuki", { note: "China" }],
    MarchMonster: ["March Monster"],
  }),
  ...rarity(Rarity.Wuwillion, {
    KeihanRailway: ["Keihan Railway", [], "Keihan", "Eizan Railway",
      { note: "JP only; Kyoto's Eizan line: themed stations and merchandise, 2025" }],
  }),
});
