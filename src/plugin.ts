import type { Dependency } from "@univerjs/core";
import type { IUniverSheetsFormulaDisplayConfig } from "./config/config";
import {
  DependentOn,
  IConfigService,
  Inject,
  Injector,
  merge,
  Plugin,
  registerDependencies,
  touchDependencies,
  UniverInstanceType,
} from "@univerjs/core";
import { UniverRenderEnginePlugin } from "@univerjs/engine-render";
import { UniverSheetsPlugin } from "@univerjs/sheets";
import { UniverSheetsUIPlugin } from "@univerjs/sheets-ui";
import { defaultPluginConfig, SHEETS_FORMULA_DISPLAY_PLUGIN_CONFIG_KEY } from "./config/config";
import { FormulaDisplayInterceptorController } from "./controllers/formula-display-interceptor.controller";
import { FormulaDisplayMenuController } from "./controllers/formula-display-menu.controller";
import { FormulaDisplayUIController } from "./controllers/formula-display-ui.controller";
import { FormulaDisplayService } from "./services/formula-display.service";

@DependentOn(UniverSheetsPlugin, UniverSheetsUIPlugin, UniverRenderEnginePlugin)
export class UniverSheetsFormulaDisplayPlugin extends Plugin {
  static override pluginName = "SHEETS_FORMULA_DISPLAY_PLUGIN";
  static override packageName = "@univer-community/sheets-formula-display";
  static override type = UniverInstanceType.UNIVER_SHEET;

  constructor(
    private readonly _config: Partial<IUniverSheetsFormulaDisplayConfig> = defaultPluginConfig,
    @Inject(Injector) protected readonly _injector: Injector,
    @IConfigService private readonly _configService: IConfigService,
  ) {
    super();

    const { menu, ...rest } = merge({}, defaultPluginConfig, this._config);

    if (menu) {
      this._configService.setConfig("menu", menu, { merge: true });
    }

    this._configService.setConfig(SHEETS_FORMULA_DISPLAY_PLUGIN_CONFIG_KEY, rest);
  }

  override onStarting(): void {
    registerDependencies(this._injector, [
      [FormulaDisplayService],
      [FormulaDisplayInterceptorController],
      [FormulaDisplayMenuController],
      [FormulaDisplayUIController],
    ] as Dependency[]);
  }

  override onReady(): void {
    touchDependencies(this._injector, [
      [FormulaDisplayInterceptorController],
      [FormulaDisplayMenuController],
      [FormulaDisplayUIController],
    ]);
  }
}
