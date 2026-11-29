import assert from "node:assert/strict";
import { test } from "node:test";
import { build } from "esbuild";
const { outputFiles } = await build({
  stdin: {
    contents: `export * from './src/features/settings/modelReferenceDraft.ts'; export * from './src/features/settings/modelFields.ts'; export * from './src/features/settings/connectionDraft.ts';`,
    resolveDir: import.meta.dirname + "/..",
  },
  bundle: true,
  format: "esm",
  write: false,
});
const {
  applyReference,
  undoReference,
  replaceField,
  fieldControls,
  prepareDraft,
} = await import(
  `data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString("base64")}`
);
test("model reference draft: leaf buffers compose with object replacements until explicit save", () => {
  const target = { layer: "definition", provider: "synthetic", model: "test" };
  const path = ["providers", target.provider, "models", 0];
  const base = {
    version: "v",
    protectedPaths: [[...path, "compat", "private"]],
    document: {
      providers: {
        synthetic: {
          models: [{ id: "test", name: "original", reasoning: false }],
        },
      },
    },
  };
  const source = {
    fields: {
      cost: { input: 1, output: 2 },
      thinkingLevelMap: { high: "ref" },
      reasoning: true,
    },
  };
  const start = { target, base, changes: [] };
  assert.throws(() => applyReference(start, source, ["compat"]), /宿主/);
  const applied = applyReference(start, source, [
    "cost",
    "thinkingLevelMap",
    "reasoning",
  ]);
  let draft = applied.draft;
  const set = (p, v, text, error) => {
    draft = {
      ...draft,
      changes: replaceField(
        draft.changes,
        { path: p, value: v, text, error },
        undefined,
      ),
    };
  };
  set(["thinkingLevelMap", "high"], "manual", "manual");
  set(["cost", "input"], undefined, "-", "invalid");
  assert.equal(
    fieldControls(draft.changes).find((c) => c.path.join(".") === "cost.input")
      .text,
    "-",
  );
  assert.throws(() => prepareDraft(draft, null), /修正/);
  assert.equal(undoReference(draft, applied.undo).kept, 2);
  set(["cost", "input"], 3, "3");
  const undone = undoReference(draft, applied.undo);
  assert.equal(undone.kept, 2);
  assert.deepEqual(prepareDraft(undone.draft, null), [
    { path: [...path, "cost"], value: { input: 3, output: 2 } },
    { path: [...path, "thinkingLevelMap"], value: { high: "manual" } },
  ]);
  assert.deepEqual(
    prepareDraft(applyReference(start, source, ["name"]).draft, null),
    [{ path: [...path, "name"], remove: true }],
  );
});
