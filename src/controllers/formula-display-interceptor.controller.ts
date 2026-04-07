import type { ICellDataForSheetInterceptor, Nullable } from "@univerjs/core";
import {
  DEFAULT_EMPTY_DOCUMENT_VALUE,
  Disposable,
  DocumentDataModel,
  Inject,
  InterceptorEffectEnum,
} from "@univerjs/core";
import { INTERCEPTOR_POINT, SheetInterceptorService } from "@univerjs/sheets";

import { FormulaDisplayService } from "../services/formula-display.service";

export class FormulaDisplayInterceptorController extends Disposable {
  constructor(
    @Inject(SheetInterceptorService) private readonly _sheetInterceptorService: SheetInterceptorService,
    @Inject(FormulaDisplayService) private readonly _formulaDisplayService: FormulaDisplayService,
  ) {
    super();

    this.disposeWithMe(
      this._sheetInterceptorService.intercept(INTERCEPTOR_POINT.CELL_CONTENT, {
        effect: InterceptorEffectEnum.Value,
        priority: 100,
        handler: (cell, context, next) => this._interceptCell(cell, context.unitId, context.rawData, next),
      }),
    );
  }

  private _interceptCell(
    cell: Nullable<ICellDataForSheetInterceptor>,
    unitId: string,
    rawData: Nullable<ICellDataForSheetInterceptor>,
    next: (value: Nullable<ICellDataForSheetInterceptor>) => Nullable<ICellDataForSheetInterceptor>,
  ): Nullable<ICellDataForSheetInterceptor> {
    const value = next(cell);

    if (!this._formulaDisplayService.get(unitId)) {
      return value;
    }

    const target = value ?? rawData;
    const formula = target?.f;

    if (!formula) {
      return value;
    }

    const formulaText = String(formula);
    const normalizedFormula = formulaText.startsWith("=") ? formulaText : `=${formulaText}`;

    return {
      ...target,
      p: this._createFormulaDocumentData(normalizedFormula),
    };
  }

  private _createFormulaDocumentData(formulaText: string): ICellDataForSheetInterceptor["p"] {
    return new DocumentDataModel({
      id: "__formula-display__",
      body: {
        dataStream: `${formulaText}${DEFAULT_EMPTY_DOCUMENT_VALUE}`,
        paragraphs: [{ startIndex: formulaText.length }],
        sectionBreaks: [{ startIndex: formulaText.length + 1 }],
        textRuns: [],
      },
      documentStyle: {},
      drawings: {},
      drawingsOrder: [],
    }).getSnapshot();
  }
}
