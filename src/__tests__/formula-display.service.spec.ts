import { describe, expect, it, vi } from "vitest";
import { Subject } from "rxjs";
import { UniverInstanceType } from "@univerjs/core";

import { FormulaDisplayService } from "../services/formula-display.service";

describe("FormulaDisplayService", () => {
  it("stores visibility state per workbook", () => {
    const unitDisposed$ = new Subject<any>();
    const service = new FormulaDisplayService({
      getTypeOfUnitDisposed$: vi.fn(() => unitDisposed$),
    } as any);

    expect(service.get("workbook-1")).toBe(false);
    expect(service.toggle("workbook-1")).toBe(true);
    expect(service.get("workbook-1")).toBe(true);
    expect(service.get("workbook-2")).toBe(false);

    unitDisposed$.next({
      getUnitId: () => "workbook-1",
    });

    expect(service.get("workbook-1")).toBe(false);
    service.dispose();
  });

  it("watches the current workbook state", () => {
    const currentWorkbook$ = new Subject<any>();
    const service = new FormulaDisplayService({
      getTypeOfUnitDisposed$: vi.fn(() => new Subject<any>()),
      getCurrentTypeOfUnit$: vi.fn((type) => {
        expect(type).toBe(UniverInstanceType.UNIVER_SHEET);
        return currentWorkbook$;
      }),
    } as any);
    const values: boolean[] = [];

    const subscription = service.currentWorkbookDisplay$().subscribe((value) => values.push(value));

    currentWorkbook$.next({
      getUnitId: () => "workbook-1",
    });
    service.set("workbook-1", true);

    expect(values).toEqual([false, true]);

    subscription.unsubscribe();
    service.dispose();
  });
});
