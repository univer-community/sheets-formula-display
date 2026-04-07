# @univer-community/sheets-formula-display

A plugin for toggling formula display in Univer Sheets.

- Extends `FWorkbook`
- Adds a `Show Formulas` ribbon menu action for Sheets UI
- Toggles formula rendering without mutating persisted workbook data

## Installation

```bash
pnpm add @univer-community/sheets-formula-display
```

## Usage

### Register the plugin

```ts
import { UniverSheetsFormulaDisplayPlugin } from "@univer-community/sheets-formula-display";

univer.registerPlugin(UniverSheetsFormulaDisplayPlugin);
```

Create the facade API:

```ts
import { FUniver } from "@univerjs/core/facade";
import "@univerjs/sheets/facade";

const univerAPI = FUniver.newAPI(univer);
```

### Facade API Methods

#### `FWorkbook`

```ts
const workbook = univerAPI.getActiveWorkbook();

workbook?.setFormulaDisplay(true);

const visible = workbook?.getFormulaDisplay();

workbook?.toggleFormulaDisplay();
```

## Menu

The plugin mounts a `Show Formulas` button in the Sheets UI `Formulas` ribbon.

When enabled, formula cells render their formula text. Toggling it again restores the computed results.

The toggle state is tracked per workbook.

## API Notes

- Formula display state is tracked per workbook
- Toggling affects rendering only; underlying formula cell data stays unchanged
- Saving the workbook still persists the original formula/result data, not the temporary display text
- This package depends on Sheets UI to show the ribbon menu; without UI, the `FWorkbook` facade API still works

## Local Development

Install dependencies:

```bash
pnpm install
```

Run lint:

```bash
pnpm lint
```

Run tests:

```bash
pnpm test
```

Run type checking:

```bash
pnpm typecheck
```

Build the library:

```bash
pnpm build
```

Build the demo:

```bash
pnpm build:demo
```

Start the demo:

```bash
pnpm dev
```

## Build Output

Running `pnpm build` generates:

- `lib/es`: ESM output
- `lib/cjs`: CommonJS output
- `lib/es/locale` and `lib/cjs/locale`: locale entry output
- `lib/types`: TypeScript declaration files

## Demo

The `demo/` directory shows a complete formula display flow:

- Initialize a Univer Sheets app with the required Sheets, UI, and formula plugins
- Register `UniverSheetsFormulaDisplayPlugin`
- Fill sample cells with formulas
- Toggle formula display through the ribbon menu or the `FWorkbook` facade API

## License

MIT
