export interface ExperienceRole {
  title: string;
  company: string;
  period: string;
  type: "eng" | "design";
  summary: string;
  highlights: string[];
  tags?: string[];
}

export const IFOOD_META = {
  company: "iFood",
  period: "Fev/2022 — Nov/2026 · 4 anos e 9 meses",
  location: "Remoto",
  icon: "https://t.ctcdn.com.br/0th0X8ke689lXvUHR-b5z7zM1cw=/i489933.jpeg",
};

export const EXPERIENCES: ExperienceRole[] = [
  {
    title: "Software Engineer Frontend (i10)",
    company: "iFood",
    period: "Jun/2025 — Nov/2026",
    type: "eng",
    summary:
      "Atuação no App Separador (Groceries), aplicação utilizada por operadores de lojas para separação e preparação de pedidos.",
    highlights: [
      "Evolução dos fluxos de substituição de itens.",
      "Aprimoramento da leitura de códigos de barras utilizando a câmera do dispositivo.",
      "Contribuições para funcionalidades de substituição inteligente de produtos.",
      "Revisões de código, refatorações e melhorias na qualidade de software.",
      "Desenvolvimento de skills e ferramentas de IA voltadas à produtividade do time de engenharia.",
    ],
    tags: ["React", "TypeScript", "Groceries", "Code Review", "AI Engineering"],
  },
  {
    title: "Software Engineer Frontend (i9)",
    company: "iFood",
    period: "Dez/2023 — Jun/2025",
    type: "eng",
    summary:
      "Desenvolvimento e evolução do Portal do Parceiro, sistemas de Backoffice e ferramentas de gerenciamento de catálogo utilizadas por parceiros e equipes de operação.",
    highlights: [
      "Criação e evolução de funcionalidades para cadastro e edição de produtos.",
      "Desenvolvimento de ferramentas para criação e gerenciamento de produtos em lote.",
      "Evolução da gestão de árvores de categorias e departamentos.",
      "Desenvolvimento de soluções internas para as equipes de operação.",
      "Contribuições para a evolução e padronização de componentes do Design System do iFood.",
    ],
    tags: [
      "React",
      "TypeScript",
      "Design Systems",
      "Backoffice",
      "Portal do Parceiro",
      "Gestão de Catálogo",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "iFood",
    period: "Out/2022 — Dez/2023",
    type: "eng",
    summary:
      "Transição de Product Design para Engenharia de Software, atuando na Extranet, plataforma legada de gerenciamento de catálogos e lojas originada da SiteMercado.",
    highlights: [
      "Manutenção e evolução de interfaces desenvolvidas em Angular.",
      "Implementação de experiências de catálogo anteriormente concebidas durante a atuação em Product Design.",
      "Participação na migração das funcionalidades da Extranet para o Portal do Parceiro, utilizando React e TypeScript.",
      "Desenvolvimento e padronização de componentes frontend.",
    ],
    tags: ["Angular", "React", "TypeScript", "Migração de Legado", "Arquitetura Frontend"],
  },
  {
    title: "Product Design Intern",
    company: "iFood",
    period: "Fev/2022 — Out/2022",
    type: "design",
    summary:
      "Atuação na criação e evolução de experiências digitais para a Extranet e o Portal do Parceiro.",
    highlights: [
      "Concepção de interfaces e fluxos de gerenciamento de catálogos e lojas.",
      "Participação na criação da experiência de catálogo da Extranet.",
      "Desenvolvimento de protótipos e colaboração com equipes de Produto e Engenharia.",
      "Concepção de soluções posteriormente implementadas durante a atuação em Engenharia Frontend.",
    ],
    tags: ["Figma", "Product Design", "UX/UI", "Prototipação"],
  },
];

export const EDUCATION = {
  course: "Engenharia da Computação",
  institution: "Instituto Federal da Paraíba (IFPB)",
  status: "Ensino superior incompleto · curso em pausa",
};
