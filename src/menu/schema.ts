import type { MenuSchemaType } from "@univerjs/ui";
import { RibbonFormulasGroup, RibbonPosition } from "@univerjs/ui";
import { TOGGLE_FORMULA_DISPLAY_MENU_ID, ToggleFormulaDisplayMenuItemFactory } from "./menu";

export const menuSchema: MenuSchemaType = {
  [RibbonPosition.FORMULAS]: {
    [RibbonFormulasGroup.OTHERS]: {
      [TOGGLE_FORMULA_DISPLAY_MENU_ID]: {
        order: 100,
        menuItemFactory: ToggleFormulaDisplayMenuItemFactory,
      },
    },
  },
};
