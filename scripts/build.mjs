import { readFileSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { build as tsdownBuild } from "tsdown";

const OUTPUT_DIRECTORY = "lib";

function cleanup() {
  rmSync(path.resolve(OUTPUT_DIRECTORY), { force: true, recursive: true });
}

function collectExternalPackages() {
  const packageJson = JSON.parse(readFileSync("package.json", "utf8"));
  return [...Object.keys(packageJson.dependencies), ...Object.keys(packageJson.peerDependencies)];
}

function collectEntries() {
  const entries = [
    { key: "index", path: "src/index.ts" },
    { key: "facade", path: "src/facade/index.ts" },
  ];
  const localeDirectory = "src/locale";
  const localeEntries = readdirSync(localeDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".ts") && entry.name.includes("-"))
    .sort((left, right) => left.name.localeCompare(right.name))
    .map(({ name }) => ({
      key: `locale/${name.replace(/\.ts$/, "")}`,
      path: path.join(localeDirectory, name),
    }));

  return [...entries, ...localeEntries];
}

async function buildProject(args) {
  if (args.includes("--cleanup")) {
    cleanup();
  }

  const externalPackages = collectExternalPackages();
  const entries = collectEntries();
  const outputs = [
    { format: "esm", outDir: "lib/es" },
    { format: "cjs", outDir: "lib/cjs" },
  ];

  await Promise.all(
    outputs.flatMap(({ format, outDir }) =>
      entries.map((entry) =>
        tsdownBuild({
          clean: false,
          dts: false,
          entry: { [entry.key]: entry.path },
          format,
          outDir,
          deps: {
            neverBundle: externalPackages,
          },
          outExtensions: () => ({ js: ".js" }),
          outputOptions: {
            codeSplitting: false,
            entryFileNames: "[name].js",
            minify: true,
          },
        }),
      ),
    ),
  );
}

async function main() {
  const [command, ...args] = process.argv.slice(2);

  if (command !== "build") {
    process.stderr.write("Usage: node ./scripts/build.mjs build [--cleanup]\n");
    process.exitCode = 1;
    return;
  }

  await buildProject(args);
}

main().catch((error) => {
  process.stderr.write(`${error instanceof Error ? (error.stack ?? error.message) : String(error)}\n`);
  process.exitCode = 1;
});
