import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "taskmind-logistics",
    kind: "project",
    title: "TaskMind Logistics",
    category: { pt: "Backend · Logística", en: "Backend · Logistics" },
    summary: {
      pt: "Núcleo de decisão para distribuição de entregas: rotas, dependências e alocação de entregadores.",
      en: "A decision engine for delivery distribution: routes, dependencies and courier allocation.",
    },
    highlight: {
      pt: "160 testes · 400 requisições concorrentes, nenhuma atribuição duplicada",
      en: "160 tests · 400 concurrent requests, zero duplicate assignments",
    },
    stack: ["Python", "FastAPI", "SQLite", "pytest"],
    status: "active",
    repository: {
      url: "https://github.com/Galegorio/TaskMindLogistics",
      label: "Galegorio/TaskMindLogistics",
    },
    illustration: "routes",
  },
  {
    slug: "taskmind-api",
    kind: "project",
    title: "TaskMind API",
    category: { pt: "Backend · Automação", en: "Backend · Automation" },
    summary: {
      pt: "API de tarefas com priorização, base para organizar pedidos em linguagem natural.",
      en: "A task API with prioritization, groundwork for handling natural-language requests.",
    },
    stack: ["Java", "Spring Boot", "JUnit"],
    status: "in-development",
    repository: { url: "https://github.com/Galegorio/TaskMindAPI", label: "Galegorio/TaskMindAPI" },
    illustration: "api",
  },
  {
    slug: "sistema-eleitoral",
    kind: "project",
    title: "Sistema Eleitoral",
    category: { pt: "Sistemas desktop", en: "Desktop systems" },
    summary: {
      pt: "Sistema de votação digital com gerenciamento, validação, persistência e apuração de votos.",
      en: "A digital voting system with management, validation, persistence and vote counting.",
    },
    stack: ["Python", "Tkinter", "SQLite"],
    status: "in-development",
    repository: {
      url: "https://github.com/Galegorio/sistema-eleitoral",
      label: "Galegorio/sistema-eleitoral",
    },
    illustration: "ballot",
  },
  {
    slug: "nutria",
    kind: "project",
    title: "NutrIA",
    category: { pt: "IA · Mobile", en: "AI · Mobile" },
    summary: {
      pt: "Inteligência artificial aplicada à assistência nutricional.",
      en: "Artificial intelligence applied to nutritional guidance.",
    },
    note: { pt: "TCC · em equipe", en: "Capstone · team project" },
    stack: ["React Native", "Firebase", "Gemini API"],
    status: "completed",
    repository: { url: "https://github.com/Vanguardevs/nutrIA", label: "Vanguardevs/nutrIA" },
    illustration: "chat",
  },
  {
    slug: "little-universe",
    kind: "lab",
    title: "Little Universe",
    category: { pt: "Simulação procedural", en: "Procedural simulation" },
    summary: {
      pt: "Um pequeno universo procedural em pixel art, onde cada execução conta uma história diferente.",
      en: "A tiny procedural universe in pixel art, where every run tells a different story.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
    status: "active",
    repository: {
      url: "https://github.com/Galegorio/ProgramasTedio",
      label: "Galegorio/ProgramasTedio",
    },
    illustration: "pixel-island",
  },
  {
    slug: "gato-desktop",
    kind: "lab",
    title: "GatoDesktop",
    category: { pt: "Aplicação desktop", en: "Desktop app" },
    summary: {
      pt: "Um companheiro virtual interativo que habita sua área de trabalho.",
      en: "An interactive virtual companion that lives on your desktop.",
    },
    stack: ["Python", "Tkinter", "PyInstaller"],
    status: "active",
    repository: {
      url: "https://github.com/Galegorio/ProgramasTedio",
      label: "Galegorio/ProgramasTedio",
    },
    illustration: "pixel-cat",
  },
];

export const featuredProjects = projects.filter((p) => p.kind === "project");
export const labProjects = projects.filter((p) => p.kind === "lab");
