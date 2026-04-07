import type { IAccessor } from "@univerjs/core";
import type { IMenuButtonItem } from "@univerjs/ui";
import { MenuItemType } from "@univerjs/ui";
import { ToggleFormulaDisplayCommand } from "../commands/toggle-formula-display.command";
import { FormulaDisplayService } from "../services/formula-display.service";

export const TOGGLE_FORMULA_DISPLAY_MENU_ID = "sheet.menu.toggle-formula-display";

export function ToggleFormulaDisplayMenuItemFactory(accessor: IAccessor): IMenuButtonItem {
  return {
    id: TOGGLE_FORMULA_DISPLAY_MENU_ID,
    commandId: ToggleFormulaDisplayCommand.id,
    type: MenuItemType.BUTTON,
    title: "sheets-formula-display.menu.title",
    tooltip: "sheets-formula-display.menu.tooltip",
    activated$: accessor.get(FormulaDisplayService).currentWorkbookDisplay$(),
  };
}
