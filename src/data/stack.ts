import type { Practice, StackTier } from "@/types/content";

export const stackTiers: StackTier[] = [
  {
    id: "core",
    items: ["Python", "FastAPI", "SQL", "SQLite", "pytest", "Git", "GitHub Actions"],
  },
  {
    id: "additional",
    items: [
      "Java",
      "Spring Boot",
      "JavaScript",
      "React Native",
      "Node.js",
      "Django",
      "PostgreSQL",
      "Firebase",
      "Docker",
      "Tkinter",
      "HTML & CSS",
      "C#",
    ],
  },
  {
    id: "learning",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Clean Architecture", "DDD"],
  },
];

export const practices: Practice[] = [
  {
    name: { pt: "Arquitetura em camadas", en: "Layered architecture" },
    where: { pt: "TaskMind Logistics · TaskMind API", en: "TaskMind Logistics · TaskMind API" },
  },
  {
    name: { pt: "Testes automatizados", en: "Automated testing" },
    where: { pt: "pytest · JUnit", en: "pytest · JUnit" },
  },
  {
    name: { pt: "Algoritmos de grafos", en: "Graph algorithms" },
    where: { pt: "Dijkstra · Kahn", en: "Dijkstra · Kahn" },
  },
  {
    name: { pt: "Integridade de dados", en: "Data integrity" },
    where: {
      pt: "Máquina de estados · idempotência · transações",
      en: "State machine · idempotency · transactions",
    },
  },
  {
    name: { pt: "APIs REST", en: "REST APIs" },
    where: { pt: "FastAPI · Spring Boot", en: "FastAPI · Spring Boot" },
  },
  {
    name: { pt: "Integração contínua", en: "Continuous integration" },
    where: { pt: "GitHub Actions", en: "GitHub Actions" },
  },
];
