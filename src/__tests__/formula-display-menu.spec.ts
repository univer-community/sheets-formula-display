import { describe, expect, it, vi } from "vitest";

import { TOGGLE_FORMULA_DISPLAY_MENU_ID, ToggleFormulaDisplayMenuItemFactory } from "../menu/menu";
import { ToggleFormulaDisplayCommand } from "../commands/toggle-formula-display.command";
import { FormulaDisplayService } from "../services/formula-display.service";

describe("ToggleFormulaDisplayMenuItemFactory", () => {
  it("returns locale keys instead of hard-coded labels", () => {
    const activated$ = vi.fn();
    const accessor = {
      get: vi.fn((token) => {
        if (token === FormulaDisplayService) {
          return {
            currentWorkbookDisplay$: () => activated$,
          };
        }

        return undefined;
      }),
    };

    expect(ToggleFormulaDisplayMenuItemFactory(accessor as any)).toMatchObject({
      id: TOGGLE_FORMULA_DISPLAY_MENU_ID,
      commandId: ToggleFormulaDisplayCommand.id,
      title: "sheets-formula-display.menu.title",
      tooltip: "sheets-formula-display.menu.tooltip",
      activated$,
    });
  });
});
