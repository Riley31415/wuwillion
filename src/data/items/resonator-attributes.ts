import type { Entry } from "../model.js";
import { Thing } from "../thing.js";

// each Resonator's Attribute (its element), owning the Resonators of it
export const RESONATOR_ATTRIBUTES: Entry[] = [
  {
    thing: Thing.Glacio,
    members: [
      [Thing.Carlotta], [Thing.Sanhua], [Thing.Zhezhi], [Thing.Lingyang], [Thing.Baizhi], [Thing.Hiyuki],
      [Thing.Suisui], [Thing.Lucilla], [Thing.Youhu],
    ],
  },
  {
    thing: Thing.Fusion,
    members: [
      [Thing.Changli], [Thing.Encore], [Thing.Anna], [Thing.Mortefi], [Thing.Brant], [Thing.Lupa], [Thing.Aemeath],
      [Thing.Mornye], [Thing.Galbrena], [Thing.Denia], [Thing.Jingran], [Thing.Chixia],
    ],
  },
  {
    thing: Thing.Electro,
    members: [
      [Thing.Yinlin], [Thing.RoverElectro], [Thing.Augusta], [Thing.Yuanwu], [Thing.XiangliYao], [Thing.Calcharo],
      [Thing.Rebecca], [Thing.Hsin], [Thing.Suoming], [Thing.Buling], [Thing.Lumi],
    ],
  },
  {
    thing: Thing.Aero,
    members: [
      [Thing.Jiyan], [Thing.RoverAero], [Thing.Cartethyia], [Thing.Iuno], [Thing.Ciaccona], [Thing.YangyangAero],
      [Thing.Jianxin], [Thing.Sigrika], [Thing.Qiuyuan], [Thing.Qingxiao], [Thing.Aalto],
    ],
  },
  {
    thing: Thing.Spectro,
    members: [
      [Thing.Shorekeeper], [Thing.RoverSpectro], [Thing.Jinhsi], [Thing.Verina], [Thing.Lucielle], [Thing.Phoebe],
      [Thing.Zani], [Thing.Lucy], [Thing.Lynae], [Thing.LuukHerssen], [Thing.Lily],
    ],
  },
  {
    thing: Thing.Havoc,
    members: [
      [Thing.Camellya], [Thing.Phrolova], [Thing.RoverHavoc], [Thing.Chisa], [Thing.Cantarella], [Thing.Roccia],
      [Thing.Danjin], [Thing.YangyangXuanling], [Thing.Taoqi],
    ],
  },
];
