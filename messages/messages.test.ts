import { describe, expect, it } from "vitest";
import en from "./en.json";
import pt from "./pt.json";

type Tree = { [key: string]: string | Tree };

/** Flattens nested messages into "Namespace.key" → value. */
function flatten(tree: Tree, prefix = ""): Record<string, string> {
  return Object.entries(tree).reduce<Record<string, string>>((acc, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === "string"
      ? { ...acc, [path]: value }
      : { ...acc, ...flatten(value, path) };
  }, {});
}

describe("messages", () => {
  const ptFlat = flatten(pt);
  const enFlat = flatten(en);

  it("has the same keys in Portuguese and English", () => {
    expect(Object.keys(enFlat).sort()).toEqual(Object.keys(ptFlat).sort());
  });

  it("has no empty strings", () => {
    const empty = Object.entries({ ...ptFlat, ...enFlat }).filter(([, v]) => v.trim() === "");
    expect(empty).toEqual([]);
  });

  it("keeps the same ICU placeholders in both languages", () => {
    const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort();
    for (const key of Object.keys(ptFlat)) {
      expect(placeholders(enFlat[key]), key).toEqual(placeholders(ptFlat[key]));
    }
  });
});
