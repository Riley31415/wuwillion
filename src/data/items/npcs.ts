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
    base: Rarity.Elusive,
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
    base: Rarity.Elusive,
  },
  { thing: Thing.Arkyria, base: Rarity.Elusive },
  {
    thing: Thing.LadyFlora,
    base: Rarity.Elusive,
    aliases: ["Flora"],
  },
  { thing: Thing.Yngvar, base: Rarity.Elusive },
  {
    thing: Thing.CMOSS,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.Suihe,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.Sumika,
    base: Rarity.Elusive,
  },
  { thing: Thing.Zahira, base: Rarity.Elusive },
  {
    thing: Thing.Vantier,
    base: Rarity.Elusive,
  },
  { thing: Thing.Shiyu, base: Rarity.Elusive },
  { thing: Thing.Aeolus, base: Rarity.Elusive },
  {
    thing: Thing.Lixian,
    base: Rarity.Elusive,
  },
  { thing: Thing.Rosemary, base: Rarity.Elusive },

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

  { thing: Thing.Starbuck, base: Rarity.Elusive },
  // Startorch Academy's search AI, in its literature center
  {
    thing: Thing.IRIS,
    base: Rarity.Elusive,
    aliases: ["IRIS", "I.R.I.S"] },
  { thing: Thing.Ishmael, base: Rarity.Elusive },
  { thing: Thing.HadrianIII, base: Rarity.Elusive, aliases: ["Hadrian"] },
  { thing: Thing.Lillibet, base: Rarity.Elusive },
  { thing: Thing.Insula, base: Rarity.Elusive },
  { thing: Thing.Itzel, base: Rarity.Elusive },
  { thing: Thing.Bardolino, base: Rarity.Elusive },
  { thing: Thing.Shifan, base: Rarity.Elusive },
  { thing: Thing.XiangLEE, base: Rarity.Elusive },
  { thing: Thing.Mahn, base: Rarity.Elusive },
  { thing: Thing.Rakosan, base: Rarity.Elusive },
  { thing: Thing.Talkie, base: Rarity.Elusive },
  {
    thing: Thing.Warren,
    base: Rarity.Elusive,
  },
  {
    thing: Thing.Grimm,
    base: Rarity.Elusive,
    aliases: ["Mr. Grimm"],
  },
  { thing: Thing.Arman, base: Rarity.Elusive },
  { thing: Thing.Muyu, base: Rarity.Elusive },
  { thing: Thing.QL1NG, base: Rarity.Elusive },
  { thing: Thing.Meta, base: Rarity.Elusive },

  { thing: Thing.Queequeg, base: Rarity.Elusive },
  {
    thing: Thing.Nyarla,
    base: Rarity.Elusive,
    aliases: ["Madame Nyarla"],
  },
  { thing: Thing.Colleen, base: Rarity.Elusive },
  { thing: Thing.Aldric, base: Rarity.Elusive },
  { thing: Thing.Capollo, base: Rarity.Elusive },
  { thing: Thing.UncleFu, base: Rarity.Elusive },
  { thing: Thing.Beatrice, base: Rarity.Elusive },
  {
    thing: Thing.Monica,
    base: Rarity.Elusive,
  },
  { thing: Thing.KUKey, base: Rarity.Elusive },
  { thing: Thing.Valentina, base: Rarity.Elusive },
  { thing: Thing.Platya, base: Rarity.Elusive },
  { thing: Thing.FilletFairmaiden, base: Rarity.Elusive },
  { thing: Thing.KingAuto, base: Rarity.Elusive },
  { thing: Thing.Minna, base: Rarity.Elusive },
  { thing: Thing.Mayo, base: Rarity.Elusive },
  { thing: Thing.Lenie, base: Rarity.Elusive },
  { thing: Thing.Jadie, base: Rarity.Elusive },
  { thing: Thing.Maja, base: Rarity.Elusive },
  { thing: Thing.ProfessorSakya, base: Rarity.Elusive, aliases: ["Sakya"] },

  { thing: Thing.Maji, base: Rarity.Wuwillion },
  // the chapters' villains, Sentinels and masters the wiki has pages for
  { thing: Thing.Leviathan, base: Rarity.Rare, aliases: ["The False Divinity"] },
  { thing: Thing.Aleph1, base: Rarity.Rare, aliases: ["Hvedrungr"] },
  { thing: Thing.Exostrider, base: Rarity.Rare, aliases: ["Baldur"] },
  { thing: Thing.Balanophora, base: Rarity.Elusive, aliases: ["Woman in Red"] },
  { thing: Thing.Xuanmiao, base: Rarity.Elusive, aliases: ["Master Xuanmiao"] },
  { thing: Thing.Promeus, base: Rarity.Elusive },
  { thing: Thing.Qiuhong, base: Rarity.Elusive },
  { thing: Thing.LiangDongyuan, base: Rarity.Elusive },
  { thing: Thing.HsinTheMoonFox, base: Rarity.Elusive, aliases: ["Moon Fox"] },
  { thing: Thing.TheBinder, base: Rarity.Elusive },
  { thing: Thing.TheRecorder, base: Rarity.Elusive },
  { thing: Thing.TheEye, base: Rarity.Elusive },
  { thing: Thing.TheRefiner, base: Rarity.Elusive },
  { thing: Thing.TheChronicler, base: Rarity.Elusive },
];
