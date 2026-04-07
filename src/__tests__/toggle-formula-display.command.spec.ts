import { describe, expect, it, vi } from "vitest";
import { IUniverInstanceService, UniverInstanceType } from "@univerjs/core";

import { ToggleFormulaDisplayCommand } from "../commands/toggle-formula-display.command";
import { FormulaDisplayService } from "../services/formula-display.service";

describe("ToggleFormulaDisplayCommand", () => {
  it("toggles the current workbook display state", () => {
    const toggle = vi.fn(() => true);
    const workbook = {
      getUnitId: () => "workbook-1",
    };
    const accessor = {
      get: vi.fn((token) => {
        if (token === FormulaDisplayService) {
          return { toggle };
        }

        if (token === IUniverInstanceService) {
          return {
            getCurrentUnitOfType: (type: UniverInstanceType) => {
              expect(type).toBe(UniverInstanceType.UNIVER_SHEET);
              return workbook;
            },
          };
        }

        return undefined;
      }),
    };

    expect(ToggleFormulaDisplayCommand.handler(accessor as any)).toBe(true);
    expect(toggle).toHaveBeenCalledWith("workbook-1");
  });

  it("returns false when there is no active workbook", () => {
    const toggle = vi.fn();
    const accessor = {
      get: vi.fn((token) => {
        if (token === FormulaDisplayService) {
          return { toggle };
        }

        if (token === IUniverInstanceService) {
          return {
            getCurrentUnitOfType: () => null,
          };
        }

        return undefined;
      }),
    };

    expect(ToggleFormulaDisplayCommand.handler(accessor as any)).toBe(false);
    expect(toggle).not.toHaveBeenCalled();
  });
});
