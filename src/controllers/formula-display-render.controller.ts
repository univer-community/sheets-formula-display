import type { Workbook } from "@univerjs/core";
import type { IRenderContext, IRenderModule } from "@univerjs/engine-render";
import { Disposable, IContextService, Inject } from "@univerjs/core";
import { RENDER_RAW_FORMULA_KEY } from "@univerjs/engine-render";
import { SheetSkeletonManagerService } from "@univerjs/sheets-ui";

import { FormulaDisplayService } from "../services/formula-display.service";

export class FormulaDisplayRenderController extends Disposable implements IRenderModule {
  constructor(
    private readonly _context: IRenderContext<Workbook>,
    @Inject(FormulaDisplayService) private readonly _formulaDisplayService: FormulaDisplayService,
    @Inject(IContextService) private readonly _contextService: IContextService,
    @Inject(SheetSkeletonManagerService) private readonly _sheetSkeletonManagerService: SheetSkeletonManagerService,
  ) {
    super();

    this._syncDisplayState(this._formulaDisplayService.get(this._context.unitId));
    this.disposeWithMe(
      this._formulaDisplayService.watch(this._context.unitId).subscribe((visible) => this._syncDisplayState(visible)),
    );
  }

  private _syncDisplayState(visible: boolean): void {
    if (this._contextService.getContextValue(RENDER_RAW_FORMULA_KEY) === visible) {
      return;
    }

    this._contextService.setContextValue(RENDER_RAW_FORMULA_KEY, visible);
    this._refreshActiveSheetSkeleton();
    this._context.mainComponent?.makeDirty(true);
    this._context.scene.makeDirty(true);
  }

  private _refreshActiveSheetSkeleton(): void {
    const activeSheet = this._context.unit.getActiveSheet();

    if (!activeSheet) {
      return;
    }

    const sheetId = activeSheet.getSheetId();
    const currentParam = this._sheetSkeletonManagerService.getSkeletonParam(sheetId);

    if (currentParam) {
      currentParam.skeleton.makeDirty(true);
      this._sheetSkeletonManagerService.reCalculate(currentParam);
      return;
    }

    const skeleton = this._sheetSkeletonManagerService.ensureSkeleton(sheetId);

    if (!skeleton) {
      return;
    }

    skeleton.makeDirty(true);
    skeleton.calculate();
  }
}
