import { describe, expect, it, vi } from "vitest";

import { FWorkbookFormulaDisplayMixin } from "../facade/f-workbook";
import { FormulaDisplayService } from "../services/formula-display.service";

describe("FWorkbookFormulaDisplayMixin", () => {
  it("sets formula display state for the current workbook", () => {
    const service = {
      set: vi.fn(),
    };
    const workbook = {
      _injector: {
        get: vi.fn((token) => {
          if (token === FormulaDisplayService) {
            return service;
          }

          throw new Error("unexpected token");
        }),
      },
      getId: vi.fn(() => "workbook-1"),
    };

    const result = FWorkbookFormulaDisplayMixin.prototype.setFormulaDisplay.call(workbook as any, true);

    expect(service.set).toHaveBeenCalledWith("workbook-1", true);
    expect(result).toBe(workbook);
  });

  it("reads formula display state for the current workbook", () => {
    const service = {
      get: vi.fn(() => true),
    };
    const workbook = {
      _injector: {
        get: vi.fn((token) => {
          if (token === FormulaDisplayService) {
            return service;
          }

          throw new Error("unexpected token");
        }),
      },
      getId: vi.fn(() => "workbook-1"),
    };

    const result = FWorkbookFormulaDisplayMixin.prototype.getFormulaDisplay.call(workbook as any);

    expect(service.get).toHaveBeenCalledWith("workbook-1");
    expect(result).toBe(true);
  });

  it("toggles formula display state for the current workbook", () => {
    const service = {
      toggle: vi.fn(() => false),
    };
    const workbook = {
      _injector: {
        get: vi.fn((token) => {
          if (token === FormulaDisplayService) {
            return service;
          }

          throw new Error("unexpected token");
        }),
      },
      getId: vi.fn(() => "workbook-1"),
    };

    const result = FWorkbookFormulaDisplayMixin.prototype.toggleFormulaDisplay.call(workbook as any);

    expect(service.toggle).toHaveBeenCalledWith("workbook-1");
    expect(result).toBe(false);
  });
});
