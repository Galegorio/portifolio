import type { Locale } from "@/i18n/routing";

/** A value that must exist in every supported locale. */
export type Localized<T = string> = Record<Locale, T>;

export type ProjectStatus = "active" | "in-development" | "completed";

/** Visual used in a card until real screenshots exist. Always labelled as an illustration. */
export type IllustrationKind = "routes" | "api" | "ballot" | "chat" | "pixel-island" | "pixel-cat";

export interface Project {
  slug: string;
  kind: "project" | "lab";
  title: string;
  category: Localized;
  summary: Localized;
  /** Short, factual highlight shown on featured cards (optional). */
  highlight?: Localized;
  stack: string[];
  status: ProjectStatus;
  /** Extra context label, e.g. "TCC · team project". */
  note?: Localized;
  repository?: { url: string; label: string };
  illustration: IllustrationKind;
}

export interface TimelineItem {
  period: string;
  title: Localized;
  place: string;
  status?: Localized;
  kind: "education" | "experience";
}

export interface Principle {
  title: Localized;
  description: Localized;
  evidence: Localized;
}

export interface StackTier {
  id: "core" | "additional" | "learning";
  items: string[];
}

export interface Practice {
  name: Localized;
  where: Localized;
}

export interface TitledText {
  title: Localized;
  body: Localized;
}

/** Technical case study for a project page. Sections without real content are omitted. */
export interface CaseStudy {
  overview: Localized;
  /** Author's role, required for team projects. */
  role?: Localized;
  problem?: Localized;
  solution?: Localized;
  architecture?: { text: Localized; diagram: Localized };
  features?: Localized<string[]>;
  decisions?: TitledText[];
  challenges?: TitledText[];
  testing?: Localized;
  metrics?: { value: string | Localized; label: Localized }[];
  metricsNote?: Localized;
  limitations?: Localized<string[]>;
  roadmap?: Localized<string[]>;
}

/** Lighter, more visual page for Lab experiments. */
export interface LabStudy {
  about: Localized;
  highlights: TitledText[];
  /** Path to a self-contained demo in /public, rendered in a sandboxed iframe. */
  demo?: { src: string; title: Localized };
  note?: Localized;
  techDetail: Localized;
}
