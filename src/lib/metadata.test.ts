import { describe, expect, it } from "vitest";
import { localizedAlternates } from "@/lib/metadata";

describe("localizedAlternates", () => {
  it("points the canonical URL at the current locale", () => {
    expect(localizedAlternates("en", "/projects").canonical).toBe("/en/projects");
  });

  it("lists every locale plus x-default (Portuguese)", () => {
    expect(localizedAlternates("pt", "/lab").languages).toEqual({
      "pt-BR": "/pt/lab",
      en: "/en/lab",
      "x-default": "/pt/lab",
    });
  });

  it("handles the home page", () => {
    expect(localizedAlternates("pt").canonical).toBe("/pt");
  });
});
