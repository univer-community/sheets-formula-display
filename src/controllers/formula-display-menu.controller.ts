import type { IDisposable } from "@univerjs/core";
import { Disposable, ICommandService, Inject } from "@univerjs/core";
import { IMenuManagerService } from "@univerjs/ui";
import { ToggleFormulaDisplayCommand } from "../commands/toggle-formula-display.command";
import { menuSchema } from "../menu/schema";

export class FormulaDisplayMenuController extends Disposable {
  private readonly _commandDisposable: IDisposable;

  constructor(
    @Inject(IMenuManagerService) private readonly _menuManagerService: IMenuManagerService,
    @ICommandService private readonly _commandService: ICommandService,
  ) {
    super();

    this._commandDisposable = this._commandService.registerCommand(ToggleFormulaDisplayCommand);
    this.disposeWithMe(this._commandDisposable);
    this._menuManagerService.mergeMenu(menuSchema);
  }
}
