import { describe, expect, it } from "vitest";
import { caseStudies } from "@/data/case-studies";
import { labStudies } from "@/data/lab-studies";
import { principles } from "@/data/principles";
import { practices } from "@/data/stack";
import { timeline } from "@/data/timeline";
import { featuredProjects, labProjects, projects } from "@/data/projects";
import { profile } from "@/data/profile";

/** Collects every path in a value where a localized object is missing a language or is empty. */
function localizationGaps(value: unknown, path = "root"): string[] {
  if (Array.isArray(value)) return value.flatMap((v, i) => localizationGaps(v, `${path}[${i}]`));
  if (value === null || typeof value !== "object") return [];

  const record = value as Record<string, unknown>;
  const hasPt = "pt" in record;
  const hasEn = "en" in record;
  if (hasPt || hasEn) {
    const ok = [record.pt, record.en].every(
      (v) => (typeof v === "string" && v.trim() !== "") || (Array.isArray(v) && v.length > 0),
    );
    if (!hasPt || !hasEn || !ok) return [path];
    if (
      Array.isArray(record.pt) &&
      Array.isArray(record.en) &&
      record.pt.length !== record.en.length
    )
      return [`${path} (list length differs)`];
    return [];
  }
  return Object.entries(record).flatMap(([k, v]) => localizationGaps(v, `${path}.${k}`));
}

describe("content data", () => {
  it("has every localized field in both languages", () => {
    const all = { projects, caseStudies, labStudies, principles, practices, timeline };
    expect(localizationGaps(all)).toEqual([]);
  });

  it("uses unique, URL-safe slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("has a case study for every featured project and nothing else", () => {
    expect(Object.keys(caseStudies).sort()).toEqual(featuredProjects.map((p) => p.slug).sort());
  });

  it("has a study page for every lab item and nothing else", () => {
    expect(Object.keys(labStudies).sort()).toEqual(labProjects.map((p) => p.slug).sort());
  });

  it("only links to https repositories on GitHub", () => {
    for (const p of projects) {
      if (p.repository)
        expect(p.repository.url).toMatch(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/);
    }
  });

  it("does not publish a phone number in the profile", () => {
    expect(JSON.stringify(profile)).not.toMatch(/\+?\d[\d\s().-]{8,}\d/);
  });
});
