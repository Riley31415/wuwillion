import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// the body a model is built on, owning the Resonators built on it; a form on a body of its own is noted
export const RESONATOR_MODELS: Entry[] = [
  {
    thing: Thing.FemaleS,
    members: [
      [Thing.Youhu], [Thing.Encore], [Thing.Suoming], [Thing.Verina], [Thing.Roccia],
    ],
  },
  {
    thing: Thing.FemaleMS,
    members: [
      [Thing.Carlotta], [Thing.Mornye], [Thing.Denia], [Thing.Rebecca], [Thing.Buling], [Thing.Lumi],
      [Thing.Cartethyia], [Thing.Sigrika], [Thing.Lucielle], [Thing.Phoebe], [Thing.Lily],
    ],
  },
  {
    thing: Thing.FemaleM,
    members: [
      [Thing.Sanhua], [Thing.Zhezhi], [Thing.Suisui], [Thing.Lupa], [Thing.Aemeath], [Thing.Chixia], [Thing.Yinlin],
      [Thing.Iuno], [Thing.Ciaccona], [Thing.Jianxin], [Thing.Shorekeeper], [Thing.Jinhsi],
      [Thing.Lucy], [Thing.Lynae], [Thing.Camellya], [Thing.Phrolova], [Thing.Chisa], [Thing.Danjin],
      [Thing.Yangyang], [Thing.Taoqi], [Thing.Rover],
    ],
  },
  {
    thing: Thing.FemaleXL,
    members: [
      [Thing.Baizhi], [Thing.Hiyuki], [Thing.Lucilla], [Thing.Changli], [Thing.Anna], [Thing.Galbrena],
      [Thing.Augusta], [Thing.Hsin], [Thing.Qingxiao], [Thing.Zani], [Thing.Cantarella],
    ],
  },
  {
    thing: Thing.FemaleZ,
    members: [
      [Thing.Cartethyia, Rarity.Uncommon, "as Fleurdelys"],
    ],
  },
  {
    thing: Thing.FemaleZ2,
    members: [
      [Thing.Aemeath, Rarity.Uncommon, "as her Mech"],
    ],
  },
  {
    thing: Thing.MaleS,
    members: [
      [Thing.Lingyang],
    ],
  },
  {
    thing: Thing.MaleM,
    members: [
      [Thing.Jingran], [Thing.XiangliYao], [Thing.Rover],
    ],
  },
  {
    thing: Thing.MaleXL,
    members: [
      [Thing.Mortefi], [Thing.Brant], [Thing.Yuanwu], [Thing.Calcharo], [Thing.Jiyan], [Thing.Qiuyuan], [Thing.Aalto],
      [Thing.LuukHerssen],
    ],
  },
];
