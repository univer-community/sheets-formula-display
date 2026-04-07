import type { Dependency } from "@univerjs/core";
import { Disposable, Inject, UniverInstanceType } from "@univerjs/core";
import { IRenderManagerService } from "@univerjs/engine-render";

import { FormulaDisplayRenderController } from "./formula-display-render.controller";

export class FormulaDisplayUIController extends Disposable {
  constructor(@Inject(IRenderManagerService) private readonly _renderManagerService: IRenderManagerService) {
    super();

    this.disposeWithMe(
      this._renderManagerService.registerRenderModule(UniverInstanceType.UNIVER_SHEET, [
        FormulaDisplayRenderController,
      ] as Dependency),
    );
  }
}
