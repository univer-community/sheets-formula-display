import { describe, expect, it, vi } from "vitest";
import { CellValueType, InterceptorEffectEnum } from "@univerjs/core";

import { FormulaDisplayInterceptorController } from "../controllers/formula-display-interceptor.controller";

function createController(showFormula: boolean) {
  const handlers = new Map<number, (cell: any, context: any, next: (value: any) => any) => any>();

  new FormulaDisplayInterceptorController(
    {
      intercept: vi.fn((_point, interceptor) => {
        handlers.set(interceptor.effect, interceptor.handler);
        return { dispose: vi.fn() };
      }),
    } as any,
    {
      get: vi.fn(() => showFormula),
    } as any,
  );

  return {
    valueHandler: handlers.get(InterceptorEffectEnum.Value),
  };
}

describe("FormulaDisplayInterceptorController", () => {
  it("adds temporary document data for formula rendering without mutating the underlying cell data", () => {
    const { valueHandler } = createController(true);

    expect(valueHandler).toBeTypeOf("function");

    const rawData = Object.freeze({
      f: "=C4/10",
      v: 0.5,
      t: CellValueType.NUMBER,
      markers: {
        tl: {
          color: "#409f11",
          size: 6,
        },
      },
    });
    const cell = Object.freeze({
      ...rawData,
    });

    const result = valueHandler!(cell, { unitId: "workbook-1", rawData }, (value) => value);

    expect(result).toMatchObject({
      f: "=C4/10",
      v: 0.5,
      t: CellValueType.NUMBER,
      markers: {
        tl: {
          color: "#409f11",
          size: 6,
        },
      },
    });
    expect(result?.p).toBeDefined();
    expect(result?.p?.body?.dataStream).toBe("=C4/10\r\n");
    expect(result).not.toBe(cell);
    expect(cell).toEqual(rawData);
    expect(rawData).toEqual({
      f: "=C4/10",
      v: 0.5,
      t: CellValueType.NUMBER,
      markers: {
        tl: {
          color: "#409f11",
          size: 6,
        },
      },
    });
  });

  it("returns computed cell content unchanged when formula display is disabled", () => {
    const { valueHandler } = createController(false);

    expect(valueHandler).toBeTypeOf("function");

    const cell = {
      f: "=C4/10",
      v: 0.5,
      t: CellValueType.NUMBER,
      markers: {
        tl: {
          color: "#409f11",
          size: 6,
        },
      },
    };

    const valueResult = valueHandler!(cell, { unitId: "workbook-1", rawData: cell }, (value) => value);

    expect(valueResult).toBe(cell);
  });
});
