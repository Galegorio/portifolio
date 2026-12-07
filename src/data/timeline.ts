import type { TimelineItem } from "@/types/content";

export const timeline: TimelineItem[] = [
  {
    kind: "experience",
    period: "2026 —",
    title: {
      pt: "Apoio administrativo e arquivo digital",
      en: "Administrative support & digital records",
    },
    place: "Carvalho e De Marco Advogados",
    status: { pt: "Atual", en: "Current" },
  },
  {
    kind: "education",
    period: "2026 — 2028",
    title: {
      pt: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
      en: "Associate degree in Systems Analysis and Development",
    },
    place: "Uni Ítalo",
    status: { pt: "Cursando", en: "In progress" },
  },
  {
    kind: "education",
    period: "2024 — 2025",
    title: {
      pt: "Técnico em Desenvolvimento de Sistemas",
      en: "Technical diploma in Systems Development",
    },
    place: "Etec Embu das Artes",
    status: { pt: "Concluído", en: "Completed" },
  },
];
