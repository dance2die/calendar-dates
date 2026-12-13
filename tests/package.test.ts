import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { beforeAll, describe, expect, test } from "vitest";
import type CalendarDatesType from "../src/index";

const rootDir = path.resolve(__dirname, "..");
const pkg = JSON.parse(
  readFileSync(path.join(rootDir, "package.json"), "utf8"),
) as Record<string, unknown>;

interface PackedFile {
  path: string;
  size: number;
}

describe("npm package contents", () => {
  let packedFiles: PackedFile[];

  beforeAll(() => {
    const stdout = execSync("npm pack --dry-run --json --ignore-scripts", {
      cwd: rootDir,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    const packResult = JSON.parse(stdout) as Array<{ files: PackedFile[] }>;
    packedFiles = packResult[0]?.files ?? [];
  }, 15000);

  test("package.json defines files allowlist and clean module/types/exports entries", () => {
    expect(pkg.files).toEqual(["dist"]);
    expect(pkg.main).toBe("./dist/calendardates.cjs.js");
    expect(pkg.module).toBe("./dist/calendardates.mjs");
    expect(Object.keys(pkg).some((key) => /^module\s+$/.test(key))).toBe(false);
    expect(pkg.types).toBe("./dist/calendardates.d.mts");
    expect(pkg.exports).toEqual({
      ".": {
        import: {
          types: "./dist/calendardates.d.mts",
          default: "./dist/calendardates.mjs",
        },
        require: {
          types: "./dist/calendardates.d.cts",
          default: "./dist/calendardates.cjs.js",
        },
      },
    });
  });

  test("publishes only required distribution and metadata files", () => {
    const filePaths = packedFiles.map((file) => file.path).sort();
    expect(filePaths).toEqual([
      "LICENSE",
      "README.md",
      "dist/calendardates.cjs.js",
      "dist/calendardates.d.cts",
      "dist/calendardates.d.mts",
      "dist/calendardates.mjs",
      "package.json",
    ]);
  });

  test("does not bundle the docs directory or development files", () => {
    const filePaths = packedFiles.map((file) => file.path);
    const excludedPrefixes = [
      "docs/",
      "src/",
      "tests/",
      ".github/",
      ".husky/",
      ".codesandbox/",
    ];

    excludedPrefixes.forEach((prefix) => {
      expect(filePaths.some((filePath) => filePath.startsWith(prefix))).toBe(
        false,
      );
    });
  });

  test("includes non-empty built bundle and declaration artifacts", () => {
    const expectedArtifacts = [
      "dist/calendardates.cjs.js",
      "dist/calendardates.d.cts",
      "dist/calendardates.d.mts",
      "dist/calendardates.mjs",
    ];

    expectedArtifacts.forEach((artifactPath) => {
      const entry = packedFiles.find((file) => file.path === artifactPath);
      expect(entry).toBeDefined();
      expect(entry?.size).toBeGreaterThan(0);
    });
  });
});

describe("built bundle runtime compatibility", () => {
  const verifyBundle = async (CalendarDatesCtor: typeof CalendarDatesType) => {
    const instance = new CalendarDatesCtor();
    const may2018 = new Date(2018, 4, 15);

    const dates = await instance.getDates(may2018);
    expect(dates).toHaveLength(42);
    expect(dates[0]).toEqual({
      date: 29,
      iso: "2018-04-29",
      type: "previous",
    });

    const matrix = await instance.getMatrix(may2018);
    expect(matrix).toHaveLength(6);
    expect(matrix[0]).toHaveLength(7);

    await expect(instance.getDates(1 as unknown as Date)).rejects.toThrow(
      "Invalid date was passed",
    );
    await expect(instance.getMatrix(new Date("invalid"))).rejects.toThrow(
      "Invalid date was passed",
    );
  };

  test("CommonJS bundle exports CalendarDates directly via require()", async () => {
    const require = createRequire(import.meta.url);
    const CalendarDatesCjs =
      require("../dist/calendardates.cjs.js") as typeof CalendarDatesType;
    await verifyBundle(CalendarDatesCjs);
  });

  test("ESM bundle exports CalendarDates as default export", async () => {
    const esmModule = (await import("../dist/calendardates.mjs")) as {
      default: typeof CalendarDatesType;
    };
    await verifyBundle(esmModule.default);
  });
});
