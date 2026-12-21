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
    id: "design",
    title: "Design Systems & UX",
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
  {
    id: "backend",
    title: "Backend, Qualidade & Infra",
    description:
      "APIs REST bem contratadas, persistência relacional, testes automatizados e containers.",
    skills: [
      "Node.js",
      "Fastify / Express",
      "PostgreSQL",
      "Drizzle / SQLite",
      "Jest & Vitest",
      "Testing Library",
      "Cypress",
      "Docker",
      "Git / GitLab",
    ],
  },
];
