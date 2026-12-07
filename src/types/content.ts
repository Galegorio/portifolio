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
