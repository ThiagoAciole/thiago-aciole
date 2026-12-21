export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend & Arquitetura",
    description:
      "Interfaces escaláveis, migração de legado, estado assíncrono e foco em experiência do usuário.",
    skills: [
      "React",
      "TypeScript",
      "JavaScript",
      "Vite",
      "React Router",
      "TanStack Query",
      "Context API",
      "AngularJS",
      "HTML5 / CSS3",
      "i18next",
    ],
  },
  {
    id: "backend",
    title: "Backend & Full-Stack",
    description:
      "APIs REST bem contratadas, persistência relacional e produtos desenvolvidos de ponta a ponta.",
    skills: [
      "Node.js",
      "Fastify / Express",
      "PostgreSQL",
      "Drizzle / SQLite",
      "REST APIs",
      "Contratos de API",
    ],
  },
  {
    id: "design",
    title: "Design Systems",
    description:
      "Base prática em Product Design aplicada na construção de bibliotecas consistentes e acessíveis.",
    skills: [
      "Design Systems",
      "Figma",
      "UX / UI",
      "Radix UI",
      "styled-components",
      "Tokens de Tema",
      "Acessibilidade",
      "Prototipação",
    ],
  },
  {
    id: "ai",
    title: "Inteligência Artificial",
    description:
      "Agentes, skills e ferramentas de IA aplicadas à produtividade do time e à engenharia de software.",
    skills: [
      "Claude Code",
      "MCP",
      "Agentes de código",
      "Skills & prompts",
      "Gemini CLI",
      "Codex",
      "OpenCode",
      "Automação com IA",
    ],
  },
  {
    id: "quality",
    title: "Qualidade & DevOps",
    description:
      "Testes automatizados, revisão de código e containers para entregas confiáveis.",
    skills: [
      "Jest & Vitest",
      "Testing Library",
      "Cypress",
      "Code Review",
      "Docker",
      "Git / GitLab",
    ],
  },
  {
    id: "mobile",
    title: "Mobile & Sistemas",
    description:
      "Aplicações nativas, integração C/C++ e ferramentas desktop voltadas para desempenho real.",
    skills: [
      "Kotlin",
      "Android SDK",
      "C / C++",
      "CMake / NDK",
      "React Native",
      "Tauri / Rust",
      "Linux & GTK4",
      "GNOME Shell",
    ],
  },
];
