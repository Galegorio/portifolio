import type { Principle } from "@/types/content";

/** Engineering principles, each backed by something verifiable in the code. */
export const principles: Principle[] = [
  {
    title: { pt: "Simplicidade", en: "Simplicity" },
    description: {
      pt: "Evitar complexidade sem propósito.",
      en: "No complexity without a reason.",
    },
    evidence: {
      pt: "O núcleo do TaskMind Logistics usa só a biblioteca padrão do Python.",
      en: "TaskMind Logistics' core runs on Python's standard library alone.",
    },
  },
  {
    title: { pt: "Arquitetura", en: "Architecture" },
    description: {
      pt: "Construir sistemas preparados para evoluir.",
      en: "Build systems that are ready to evolve.",
    },
    evidence: {
      pt: "Camadas de domínio, serviços e repositórios nos dois TaskMind.",
      en: "Domain, service and repository layers in both TaskMind projects.",
    },
  },
  {
    title: { pt: "Qualidade", en: "Quality" },
    description: {
      pt: "Priorizar confiabilidade e manutenibilidade.",
      en: "Reliability and maintainability come first.",
    },
    evidence: {
      pt: "160 testes automatizados no TaskMind Logistics, rodando no GitHub Actions.",
      en: "160 automated tests in TaskMind Logistics, running on GitHub Actions.",
    },
  },
  {
    title: { pt: "Curiosidade", en: "Curiosity" },
    description: {
      pt: "Questionar, experimentar e aprender continuamente.",
      en: "Question, experiment, keep learning.",
    },
    evidence: {
      pt: "O Lab inteiro existe por causa dela.",
      en: "The whole Lab exists because of it.",
    },
  },
];
