import { Group } from "../group.js";
import { things } from "../model.js";

// the Matrix's runs, a cycle a version: it opened in 3.0 as the Doubled Pawns Matrix, reworked and renamed the
// Endstate Matrix in 3.2; a run in several versions has a link for each (the 3.8 data's newtowerwave)
export const MatrixSeason = things(Group.MatrixSeason, {
  DoubledPawnsMatrix3_0: ["Doubled Pawns Matrix 3.0"],
  DoubledPawnsMatrix3_1: ["Doubled Pawns Matrix 3.1"],
  EndstateMatrix3_2: ["Endstate Matrix 3.2"],
  EndstateMatrix3_3: ["Endstate Matrix 3.3"],
  EndstateMatrix3_4: ["Endstate Matrix 3.4"],
  EndstateMatrix3_5: ["Endstate Matrix 3.5"],
  EndstateMatrix3_6: ["Endstate Matrix 3.6"],
  EndstateMatrix3_7: ["Endstate Matrix 3.7"],
  EndstateMatrix3_8: ["Endstate Matrix 3.8"],
  EndstateMatrix4_0: ["Endstate Matrix 4.0"],
});
