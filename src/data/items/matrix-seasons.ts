import type { Entry } from "../model.js";
import { Thing } from "../thing.js";

// the Matrix's runs, a cycle a version: it opened in 3.0 as the Doubled Pawns Matrix, reworked and renamed the
// Endstate Matrix in 3.2; a run in several versions has a link for each (the 3.8 data's newtowerwave)

export const MATRIX_SEASONS: Entry[] = [
  {
    thing: Thing.DoubledPawnsMatrix3_0,
    members: [
      [Thing.InfernoRider], [Thing.LampylumenMyriad], [Thing.FeilianBeringal], [Thing.SentryConstruct],
    ],
  },
  {
    thing: Thing.DoubledPawnsMatrix3_1,
    members: [
      [Thing.ImpermanenceHeron], [Thing.Hyvatia], [Thing.FeilianBeringal], [Thing.SentryConstruct],
    ],
  },
  {
    thing: Thing.EndstateMatrix3_2,
    members: [
      [Thing.CallFromBeyondTheStars],
      [Thing.ThunderingMephis], [Thing.ImpermanenceHeron], [Thing.NamelessExplorer], [Thing.Sigillum],
      [Thing.MatrixMimic],
    ],
  },
  {
    thing: Thing.EndstateMatrix3_3,
    members: [
      [Thing.CallFromBeyondTheStars],
      [Thing.ThunderingMephis], [Thing.ReactorHusk], [Thing.NamelessExplorer], [Thing.Scar],
      [Thing.MatrixMimic],
    ],
  },
  {
    thing: Thing.EndstateMatrix3_4,
    members: [
      [Thing.CallFromBeyondTheStars],
      [Thing.Fleurdelys], [Thing.ReactorHusk], [Thing.Sigillum], [Thing.MatrixSwarm],
      [Thing.MatrixMimic],
    ],
  },
  {
    thing: Thing.EndstateMatrix3_5,
    members: [
      [Thing.ProjectionBladeOfAThousandArts],
      [Thing.MourningAix], [Thing.Fleurdelys], [Thing.ReactorHusk], [Thing.MatrixSwarm],
      [Thing.MatrixMimic],
    ],
  },
  {
    thing: Thing.EndstateMatrix3_6,
    members: [
      [Thing.ProjectionBladeOfAThousandArts],
      [Thing.TempestMephis], [Thing.MourningAix], [Thing.SentryConstruct], [Thing.MyriadSnareRustfireChassis],
      [Thing.MatrixMimic],
    ],
  },
  {
    thing: Thing.EndstateMatrix3_7,
    members: [
      [Thing.ProjectionBladeOfAThousandArts],
      [Thing.ForbiddenBastion], [Thing.Crownless], [Thing.InfernoRider], [Thing.CalamityEffigy],
      [Thing.MatrixMimic],
    ],
  },
  {
    thing: Thing.EndstateMatrix3_8,
    members: [
      [Thing.ProjectionBladeOfAThousandArts],
      [Thing.Crownless], [Thing.FeilianBeringal], [Thing.Sigillum], [Thing.DeniaEnemy],
      [Thing.MatrixMimic],
    ],
  },
  {
    thing: Thing.EndstateMatrix4_0,
    members: [
      [Thing.ImpermanenceHeron], [Thing.FeilianBeringal], [Thing.Hyvatia], [Thing.SuhsinTheInevitable],
    ],
  },
];
