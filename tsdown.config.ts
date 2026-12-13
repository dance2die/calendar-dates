import { defineConfig } from "tsdown";

export default defineConfig({
  entry: {
    calendardates: "src/index.ts",
  },
  format: ["cjs", "esm"],
  target: "es2020",
  dts: true,
  minify: true,
  clean: true,
  cjsDefault: true,
  outExtensions({ format }) {
    if (format === "cjs") {
      return { js: ".cjs.js", dts: ".d.cts" };
    }
    return { js: ".mjs", dts: ".d.mts" };
  },
  inputOptions(options, _format, { cjsDts }) {
    if (!cjsDts) return options;

    const existingPlugins = Array.isArray(options.plugins)
      ? options.plugins
      : options.plugins
        ? [options.plugins]
        : [];

    return {
      ...options,
      plugins: [
        ...existingPlugins,
        {
          name: "cjs-dts-export-equals",
          generateBundle(_outputOptions, bundle) {
            for (const item of Object.values(bundle)) {
              if (item.type === "chunk" && item.fileName.endsWith(".d.cts")) {
                item.code = item.code.replace(
                  /export\s*\{\s*type CalendarDate,\s*type CalendarMatrix,\s*type MonthType,\s*CalendarDates as default\s*\};?/,
                  [
                    "declare namespace CalendarDates {",
                    "  export type { CalendarDate, CalendarMatrix, MonthType };",
                    "}",
                    "export = CalendarDates;",
                  ].join("\n"),
                );
              }
            }
          },
        },
      ],
    };
  },
});
