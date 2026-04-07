import { LocaleType, mergeLocales, Univer, UniverInstanceType } from "@univerjs/core";
import { FUniver } from "@univerjs/core/facade";
import { UniverDocsPlugin } from "@univerjs/docs";
import { UniverDocsUIPlugin } from "@univerjs/docs-ui";
import { UniverFormulaEnginePlugin } from "@univerjs/engine-formula";
import { UniverRenderEnginePlugin } from "@univerjs/engine-render";
import { UniverSheetsPlugin } from "@univerjs/sheets";
import "@univerjs/sheets/facade";
import { UniverSheetsFormulaPlugin } from "@univerjs/sheets-formula";
import { UniverSheetsFormulaUIPlugin } from "@univerjs/sheets-formula-ui";
import { UniverSheetsNumfmtPlugin } from "@univerjs/sheets-numfmt";
import { UniverSheetsNumfmtUIPlugin } from "@univerjs/sheets-numfmt-ui";
import { UniverSheetsUIPlugin } from "@univerjs/sheets-ui";
import { UniverUIPlugin } from "@univerjs/ui";

import DesignEnUS from "@univerjs/design/locale/en-US";
import DocsUIEnUS from "@univerjs/docs-ui/locale/en-US";
import SheetsEnUS from "@univerjs/sheets/locale/en-US";
import SheetsFormulaUIEnUS from "@univerjs/sheets-formula-ui/locale/en-US";
import SheetsNumfmtUIEnUS from "@univerjs/sheets-numfmt-ui/locale/en-US";
import SheetsUIEnUS from "@univerjs/sheets-ui/locale/en-US";
import UIEnUS from "@univerjs/ui/locale/en-US";

import { UniverSheetsFormulaDisplayPlugin } from "../src";
import SheetsFormulaDisplayEnUS from "../src/locale/en-US";

import "@univerjs/design/lib/index.css";
import "@univerjs/ui/facade";
import "@univerjs/ui/lib/index.css";
import "@univerjs/docs-ui/lib/index.css";
import "@univerjs/sheets-ui/lib/index.css";
import "@univerjs/sheets-formula-ui/lib/index.css";
import "@univerjs/sheets-numfmt-ui/lib/index.css";

const univer = new Univer({
  locale: LocaleType.EN_US,
  locales: {
    [LocaleType.EN_US]: mergeLocales(
      DesignEnUS,
      UIEnUS,
      DocsUIEnUS,
      SheetsEnUS,
      SheetsUIEnUS,
      SheetsFormulaUIEnUS,
      SheetsNumfmtUIEnUS,
      SheetsFormulaDisplayEnUS,
    ),
  },
});

univer.registerPlugin(UniverRenderEnginePlugin);
univer.registerPlugin(UniverFormulaEnginePlugin);
univer.registerPlugin(UniverUIPlugin, { container: "app" });
univer.registerPlugin(UniverDocsPlugin);
univer.registerPlugin(UniverDocsUIPlugin);
univer.registerPlugin(UniverSheetsPlugin);
univer.registerPlugin(UniverSheetsUIPlugin);
univer.registerPlugin(UniverSheetsFormulaPlugin);
univer.registerPlugin(UniverSheetsFormulaUIPlugin);
univer.registerPlugin(UniverSheetsNumfmtPlugin);
univer.registerPlugin(UniverSheetsNumfmtUIPlugin);
univer.registerPlugin(UniverSheetsFormulaDisplayPlugin);
univer.createUnit(UniverInstanceType.UNIVER_SHEET, {});

const univerAPI = FUniver.newAPI(univer);
const workbook = univerAPI.getActiveWorkbook();
if (!workbook) {
  throw new Error("Demo workbook was not created.");
}
const activeWorkbook = workbook;

const sheet = activeWorkbook.getActiveSheet();
sheet.getRange("A1:C5").setValues([
  ["item", "qty", "total"],
  ["apple", 2, "=B2*10"],
  ["pear", 3, "=B3*8"],
  ["sum", "", "=SUM(C2:C3)"],
  ["ratio", "", "=C4/10"],
]);

const statusElement = document.getElementById("formula-display-status");

function updateFormulaDisplayStatus() {
  if (statusElement) {
    statusElement.textContent = `Formula display: ${activeWorkbook.getFormulaDisplay() ? "on" : "off"}`;
  }
}

document.getElementById("facade-show-formulas")?.addEventListener("click", () => {
  activeWorkbook.setFormulaDisplay(true);
  updateFormulaDisplayStatus();
});

document.getElementById("facade-hide-formulas")?.addEventListener("click", () => {
  activeWorkbook.setFormulaDisplay(false);
  updateFormulaDisplayStatus();
});

document.getElementById("facade-toggle-formulas")?.addEventListener("click", () => {
  activeWorkbook.toggleFormulaDisplay();
  updateFormulaDisplayStatus();
});

updateFormulaDisplayStatus();
