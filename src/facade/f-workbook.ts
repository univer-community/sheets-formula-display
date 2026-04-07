import { FWorkbook } from "@univerjs/sheets/facade";

import { FormulaDisplayService } from "../services/formula-display.service";

export interface IFWorkbookFormulaDisplayMixin {
  getFormulaDisplay(): boolean;
  setFormulaDisplay(visible: boolean): FWorkbook;
  toggleFormulaDisplay(): boolean;
}

export class FWorkbookFormulaDisplayMixin extends FWorkbook implements IFWorkbookFormulaDisplayMixin {
  getFormulaDisplay(): boolean {
    return this._injector.get(FormulaDisplayService).get(this.getId());
  }

  setFormulaDisplay(visible: boolean): FWorkbook {
    this._injector.get(FormulaDisplayService).set(this.getId(), visible);
    return this;
  }

  toggleFormulaDisplay(): boolean {
    return this._injector.get(FormulaDisplayService).toggle(this.getId());
  }
}

FWorkbook.extend(FWorkbookFormulaDisplayMixin);

declare module "@univerjs/sheets/facade" {
  interface FWorkbook extends IFWorkbookFormulaDisplayMixin {}
}
