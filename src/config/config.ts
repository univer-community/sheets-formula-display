import type { MenuConfig } from "@univerjs/ui";

export const SHEETS_FORMULA_DISPLAY_PLUGIN_CONFIG_KEY = "sheets-formula-display.config";

export const configSymbol = Symbol(SHEETS_FORMULA_DISPLAY_PLUGIN_CONFIG_KEY);

export interface IUniverSheetsFormulaDisplayConfig {
  menu?: MenuConfig;
}

export const defaultPluginConfig: IUniverSheetsFormulaDisplayConfig = {};
