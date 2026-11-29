import { describe, expect, it } from "vitest";
import { getContent } from "./index";
import { locales } from "@/i18n/routing";

function leafPaths(value: unknown, prefix = ""): string[] {
  if (typeof value === "object" && value !== null) {
    return Object.entries(value).flatMap(([key, child]) =>
      leafPaths(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  // Flags such as workSample are structure, not text.
  return typeof value === "boolean" ? [] : [prefix];
}

function getAtPath(value: unknown, path: string): unknown {
  return path
    .split(".")
    .reduce<unknown>((o, k) => (o as Record<string, unknown>)[k], value);
}

describe("getContent", () => {
  it("shows the name in every locale", () => {
    for (const locale of locales) {
      expect(getContent(locale).name).toBe("Tobias Roeske");
    }
  });

  it("has every text in de and en, and none is empty", () => {
    const de = getContent("de");
    const en = getContent("en");
    expect(leafPaths(en).sort()).toEqual(leafPaths(de).sort());
    for (const content of [de, en]) {
      for (const path of leafPaths(content)) {
        const text = getAtPath(content, path);
        expect(typeof text === "string" && text.trim().length > 0).toBe(true);
      }
    }
  });
});
