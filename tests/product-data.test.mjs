import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import path from "node:path";

import { FINISHES, resolveFinish } from "../src/product-data.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("finish catalog keeps the workshop contract", () => {
  assert.deepEqual(
    FINISHES.map(({ id, label }) => ({ id, label })),
    [
      { id: "moonlight", label: "月光银" },
      { id: "fog-blue", label: "雾蓝" },
      { id: "graphite", label: "石墨黑" },
    ],
  );
});

test("every finish references an available product image", async () => {
  await Promise.all(FINISHES.map(({ asset }) => access(path.join(root, asset))));
});

test("resolveFinish returns the finish selected by the user", () => {
  FINISHES.forEach((expected, index) => {
    assert.equal(resolveFinish(index), expected, expected.label + " should resolve from index " + index);
  });
});

test("invalid finish indexes are rejected", () => {
  for (const invalid of [-1, FINISHES.length, 1.5, "fog-blue", null]) {
    assert.throws(() => resolveFinish(invalid), RangeError);
  }
});

test("finish controls remain native accessible buttons", async () => {
  const html = await readFile(path.join(root, "index.html"), "utf8");
  const controls = [...html.matchAll(/<button[^>]+data-finish-index="(\d)"[^>]+aria-pressed="(true|false)"/g)];
  assert.equal(controls.length, FINISHES.length);
  assert.deepEqual(controls.map((match) => match[1]), ["0", "1", "2"]);
  assert.equal(controls.filter((match) => match[2] === "true").length, 1);
});
