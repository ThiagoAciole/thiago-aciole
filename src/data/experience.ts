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
  period: "dez/2021 – nov/2026 · ~5 anos",
  location: "Remoto",
  icon: "https://t.ctcdn.com.br/0th0X8ke689lXvUHR-b5z7zM1cw=/i489933.jpeg",
};

export const EXPERIENCES: ExperienceRole[] = [
  {
    title: "Software Engineer Frontend (i10)",
    company: "iFood",
    period: "jun/2025 – nov/2026",
    type: "eng",
    summary:
      "Evolução de fluxos críticos de varejo alimentar, arquitetura de componentes reutilizáveis e colaboração direta com produto e backend.",
    highlights: [
      "Atuação no App Separador (Groceries) em fluxos de separação de pedidos e leitura de códigos de barras usados na operação de lojas.",
      "Cultura de qualidade com 235 merge requests e 204 code reviews aprovados no GitLab (2022–2026), além de testes com Jest, Vitest, Testing Library e Cypress.",
    ],
    tags: [
      "App Separador (Groceries)",
      "Design Systems",
      "235 MRs · 204 reviews",
      "React & TypeScript",
    ],
  },
  {
    title: "Software Engineer Frontend (i9)",
    company: "iFood",
    period: "dez/2023 – jun/2025",
    type: "eng",
    summary:
      "Modernização de interfaces legadas e evolução de ferramentas internas de backoffice para parceiros.",
    highlights: [
      "Migração incremental de AngularJS para React + TypeScript, elevando consistência visual e manutenibilidade.",
      "Evolução do Portal do Parceiro e da Extranet de Catálogo com integração de APIs REST e cobertura de testes automatizados.",
    ],
    tags: [
      "AngularJS → React",
      "Portal do Parceiro",
      "Extranet de Catálogo",
      "APIs REST",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "iFood",
    period: "out/2022 – dez/2023",
    type: "eng",
    summary:
      "Transição de Product Design para Engenharia Frontend, atuando em novas telas, correções e padronização de componentes no Portal do Parceiro.",
    highlights: [],
    tags: ["Portal do Parceiro", "React", "TypeScript"],
  },
  {
    title: "Product Design Intern",
    company: "iFood",
    period: "dez/2021 – out/2022",
    type: "design",
    summary:
      "Design de interfaces, prototipação no Figma e colaboração multidisciplinar na experiência de parceiros dentro do Portal do Parceiro.",
    highlights: [],
    tags: ["Figma", "Product Design", "UX / UI"],
  },
];

export const EDUCATION = {
  course: "Engenharia da Computação",
  institution: "Instituto Federal da Paraíba (IFPB)",
  status: "Ensino superior incompleto · curso em pausa",
};
