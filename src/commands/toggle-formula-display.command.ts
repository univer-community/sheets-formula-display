import type { ICommand } from "@univerjs/core";
import { CommandType, IUniverInstanceService, UniverInstanceType } from "@univerjs/core";
import type { Workbook } from "@univerjs/core";
import { FormulaDisplayService } from "../services/formula-display.service";

export const ToggleFormulaDisplayCommand: ICommand = {
  id: "sheet.command.toggle-formula-display",
  type: CommandType.COMMAND,
  handler: (accessor) => {
    const univerInstanceService = accessor.get(IUniverInstanceService);
    const formulaDisplayService = accessor.get(FormulaDisplayService);
    const workbook = univerInstanceService.getCurrentUnitOfType<Workbook>(UniverInstanceType.UNIVER_SHEET);

    if (!workbook) {
      return false;
    }

    formulaDisplayService.toggle(workbook.getUnitId());
    return true;
  },
};
