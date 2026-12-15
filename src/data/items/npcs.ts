import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const NPCS: Entry[] = [
  { thing: Thing.JueNpc, name: "Jué", base: Rarity.Common, aliases: ["Jue"] },
  {
    thing: Thing.LoreleiNpc, name: "Lorelei",
    base: Rarity.Uncommon,
    aliases: ["Phantom: Lorelei"],
  },

  {
    thing: Thing.FenricoNpc, name: "Fenrico",
    base: Rarity.Common,
    aliases: ["Reminiscence: Fenrico"],
  },
  {
    thing: Thing.SigillumNpc, name: "Sigillum",
    base: Rarity.Legendary,
    aliases: ["Phantom: Sigillum"],
  },

  {
    thing: Thing.ScarNpc, name: "Scar",
    base: Rarity.Common,
    aliases: ["Scar: Lightbane Reversal", "Scar: Aberrant Nightmare"],
  },

  // non-playable Resonators the story gives a Forte, Resonance ability or Tacet Mark (encore.moe's story
  // text), and the dead of Lily's train; Rosemary, Liam and Dhalifa have no such line
  {
    thing: Thing.Mya,
    base: Rarity.Rare,
  },
  {
    thing: Thing.Cassandra,
    base: Rarity.Rare,
  },
  {
    thing: Thing.Mingyan,
    base: Rarity.Rare,
    aliases: ["Arcane Artist"],
  },
  {
    thing: Thing.Liam,
    base: Rarity.Legendary,
  },
  { thing: Thing.Arkyria, base: Rarity.Legendary },
  {
    thing: Thing.LadyFlora,
    base: Rarity.Legendary,
    aliases: ["Flora"],
  },
  { thing: Thing.Yngvar, base: Rarity.Legendary },
  {
    thing: Thing.CMOSS,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.Suihe,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.Sumika,
    base: Rarity.Legendary,
  },
  { thing: Thing.Zahira, base: Rarity.Legendary },
  {
    thing: Thing.Vantier,
    base: Rarity.Legendary,
  },
  { thing: Thing.Shiyu, base: Rarity.Legendary },
  { thing: Thing.Aeolus, base: Rarity.Legendary },
  {
    thing: Thing.Lixian,
    base: Rarity.Legendary,
  },
  { thing: Thing.Rosemary, base: Rarity.Legendary },

  // Named non-playable story characters, ranked off main-story dialogue lines in the 3.8 datamine; a region only
  // where certain.
  { thing: Thing.Abby, base: Rarity.Common, aliases: ["Abraxas"] },
  {
    thing: Thing.GrandArchitect,
    base: Rarity.Common,
    aliases: ["Schwarzloch", "Nivora", "Kharon", "Triss", "Weiying"],
  },

  {
    thing: Thing.Cristoforo,
    base: Rarity.Rare,
  },
  {
    thing: Thing.Avidius,
    base: Rarity.Rare,
  },
  { thing: Thing.Chimera, base: Rarity.Rare },
  { thing: Thing.Imperator, base: Rarity.Rare },
  {
    thing: Thing.Dhalifa,
    base: Rarity.Rare,
  },
  {
    thing: Thing.TheShaper,
    base: Rarity.Rare,
    aliases: ["Shaper", "Isander"],
  },
  { thing: Thing.Namipon, base: Rarity.Rare },

  { thing: Thing.Ahab, base: Rarity.Rare },
  { thing: Thing.Nestor, base: Rarity.Rare },
  { thing: Thing.Gyokuro, base: Rarity.Rare },
  { thing: Thing.Pascar, base: Rarity.Rare },
  {
    thing: Thing.PriestAlessio,
    base: Rarity.Rare,
    aliases: ["Alessio"],
  },
  { thing: Thing.MsVoss, base: Rarity.Rare, aliases: ["Voss"] },
  {
    thing: Thing.Sevi,
    base: Rarity.Rare,
    aliases: ["Professor Sevi"],
  },
  { thing: Thing.NANA, base: Rarity.Rare, aliases: ["NANA"] },
  { thing: Thing.Margherita, base: Rarity.Rare },
  {
    thing: Thing.Fulmine,
    base: Rarity.Rare,
    aliases: ["Mr. Fulmine"],
  },
  { thing: Thing.GeshuLin, base: Rarity.Rare },
  { thing: Thing.Xinyi, base: Rarity.Rare },
  { thing: Thing.Zhiyuan, base: Rarity.Rare },
  { thing: Thing.Weining, base: Rarity.Rare },
  { thing: Thing.Lenore, base: Rarity.Rare },
  { thing: Thing.Liangyu, base: Rarity.Rare },

  { thing: Thing.Starbuck, base: Rarity.Legendary },
  // Startorch Academy's search AI, in its literature center
  {
    thing: Thing.IRIS,
    base: Rarity.Legendary,
    aliases: ["IRIS", "I.R.I.S"] },
  { thing: Thing.Ishmael, base: Rarity.Legendary },
  { thing: Thing.HadrianIII, base: Rarity.Legendary, aliases: ["Hadrian"] },
  { thing: Thing.Lillibet, base: Rarity.Legendary },
  { thing: Thing.Insula, base: Rarity.Legendary },
  { thing: Thing.Itzel, base: Rarity.Legendary },
  { thing: Thing.Bardolino, base: Rarity.Legendary },
  { thing: Thing.Shifan, base: Rarity.Legendary },
  { thing: Thing.XiangLEE, base: Rarity.Legendary },
  { thing: Thing.Mahn, base: Rarity.Legendary },
  { thing: Thing.Rakosan, base: Rarity.Legendary },
  { thing: Thing.Talkie, base: Rarity.Legendary },
  {
    thing: Thing.Warren,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.Grimm,
    base: Rarity.Legendary,
    aliases: ["Mr. Grimm"],
  },
  { thing: Thing.Arman, base: Rarity.Legendary },
  { thing: Thing.Muyu, base: Rarity.Legendary },
  { thing: Thing.QL1NG, base: Rarity.Legendary },
  { thing: Thing.Meta, base: Rarity.Legendary },

  { thing: Thing.Queequeg, base: Rarity.Legendary },
  {
    thing: Thing.Nyarla,
    base: Rarity.Legendary,
    aliases: ["Madame Nyarla"],
  },
  { thing: Thing.Colleen, base: Rarity.Legendary },
  { thing: Thing.Aldric, base: Rarity.Legendary },
  { thing: Thing.Capollo, base: Rarity.Legendary },
  { thing: Thing.UncleFu, base: Rarity.Legendary },
  { thing: Thing.Beatrice, base: Rarity.Legendary },
  {
    thing: Thing.Monica,
    base: Rarity.Legendary,
  },
  { thing: Thing.KUKey, base: Rarity.Legendary },
  { thing: Thing.Valentina, base: Rarity.Legendary },
  { thing: Thing.Platya, base: Rarity.Legendary },
  { thing: Thing.FilletFairmaiden, base: Rarity.Legendary },
  { thing: Thing.KingAuto, base: Rarity.Legendary },
  { thing: Thing.Minna, base: Rarity.Legendary },
  { thing: Thing.Mayo, base: Rarity.Legendary },
  { thing: Thing.Lenie, base: Rarity.Legendary },
  { thing: Thing.Jadie, base: Rarity.Legendary },
  { thing: Thing.Maja, base: Rarity.Legendary },
  { thing: Thing.ProfessorSakya, base: Rarity.Legendary, aliases: ["Sakya"] },

  { thing: Thing.Maji, base: Rarity.Wuwillion },
  // the chapters' villains, Sentinels and masters the wiki has pages for
  { thing: Thing.Leviathan, base: Rarity.Rare, aliases: ["The False Divinity"] },
  { thing: Thing.Aleph1, base: Rarity.Rare, aliases: ["Hvedrungr"] },
  { thing: Thing.Exostrider, base: Rarity.Rare, aliases: ["Baldur"] },
  { thing: Thing.Balanophora, base: Rarity.Legendary, aliases: ["Woman in Red"] },
  { thing: Thing.Xuanmiao, base: Rarity.Legendary, aliases: ["Master Xuanmiao"] },
  { thing: Thing.Promeus, base: Rarity.Legendary },
  { thing: Thing.Qiuhong, base: Rarity.Legendary },
  { thing: Thing.LiangDongyuan, base: Rarity.Legendary },
  { thing: Thing.HsinTheMoonFox, base: Rarity.Legendary, aliases: ["Moon Fox"] },
  { thing: Thing.TheBinder, base: Rarity.Legendary },
  { thing: Thing.TheRecorder, base: Rarity.Legendary },
  { thing: Thing.TheEye, base: Rarity.Legendary },
  { thing: Thing.TheRefiner, base: Rarity.Legendary },
  { thing: Thing.TheChronicler, base: Rarity.Legendary },
];
