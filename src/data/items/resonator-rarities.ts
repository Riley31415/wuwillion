import type { Entry } from "../model.js";
import { Thing } from "../thing.js";

// a Resonator's stars in the game (encore.moe's QualityId), each owning its Resonators
export const RESONATOR_RARITIES: Entry[] = [
  {
    thing: Thing.FourStarResonator,
    members: [
      [Thing.Sanhua], [Thing.Baizhi], [Thing.Youhu], [Thing.Mortefi], [Thing.Chixia], [Thing.Yuanwu], [Thing.Buling],
      [Thing.Lumi], [Thing.YangyangAero], [Thing.Aalto], [Thing.Danjin], [Thing.Taoqi],
    ],
    aliases: ["4 Star Resonator", "4-star Resonator"],
  },
  {
    thing: Thing.FiveStarResonator,
    members: [
      [Thing.Carlotta], [Thing.Zhezhi], [Thing.Lingyang], [Thing.Hiyuki], [Thing.Suisui], [Thing.Lucilla],
      [Thing.Changli], [Thing.Encore], [Thing.Anna], [Thing.Brant], [Thing.Lupa], [Thing.Aemeath], [Thing.Mornye],
      [Thing.Galbrena], [Thing.Denia], [Thing.Jingran], [Thing.Yinlin], [Thing.Augusta],
      [Thing.XiangliYao], [Thing.Calcharo], [Thing.Rebecca], [Thing.Hsin], [Thing.Suoming], [Thing.Jiyan],
      [Thing.Cartethyia], [Thing.Iuno], [Thing.Ciaccona], [Thing.Jianxin], [Thing.Sigrika],
      [Thing.Qiuyuan], [Thing.Qingxiao], [Thing.Shorekeeper], [Thing.Jinhsi], [Thing.Verina],
      [Thing.Lucielle], [Thing.Phoebe], [Thing.Zani], [Thing.Lucy], [Thing.Lynae], [Thing.LuukHerssen], [Thing.Lily],
      [Thing.Camellya], [Thing.Phrolova], [Thing.Chisa], [Thing.Cantarella], [Thing.Roccia],
      [Thing.YangyangXuanling], [Thing.Rover],
    ],
    aliases: ["5 Star Resonator", "5-star Resonator"],
  },
  // in the standard Convene's 5★ pool, as against a limited banner's
  {
    thing: Thing.StandardFiveStarResonator,
    members: [
      [Thing.Lingyang], [Thing.Encore], [Thing.Calcharo], [Thing.Jianxin], [Thing.Verina],
    ],
  },
];
