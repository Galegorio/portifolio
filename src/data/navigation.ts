/** Sections of the home page reachable from the main navigation. */
export const navSections = [
  { id: "about", labelKey: "about" },
  { id: "projects", labelKey: "projects" },
  { id: "lab", labelKey: "lab" },
  { id: "contact", labelKey: "contact" },
] as const;

export type NavSectionId = (typeof navSections)[number]["id"];
