export interface ExperienceRole {
  title: string;
  company: string;
  period: string;
  type: "eng" | "design";
  summary: string;
}

export const EXPERIENCES: ExperienceRole[] = [
  {
    title: "Software Engineer Frontend (i10)",
    company: "iFood",
    period: "jun/2025 – nov/2026",
    type: "eng",
    summary:
      "Evolução de fluxos críticos de varejo alimentar, arquitetura de componentes reutilizáveis, revisões técnicas e colaboração direta com produto e backend.",
  },
  {
    title: "Software Engineer Frontend (i9)",
    company: "iFood",
    period: "dez/2023 – jun/2025",
    type: "eng",
    summary:
      "Migração de telas legadas de AngularJS para React + TypeScript, integração com APIs REST, cobertura de testes automatizados e manutenção do catálogo.",
  },
  {
    title: "Software Engineer Intern",
    company: "iFood",
    period: "out/2022 – dez/2023",
    type: "eng",
    summary:
      "Transição da área de design para engenharia frontend, atuando em correções, novas telas e padronização de interfaces no Portal do Parceiro.",
  },
  {
    title: "Product Design Intern",
    company: "iFood",
    period: "dez/2021 – out/2022",
    type: "design",
    summary:
      "Design de interfaces, prototipação no Figma e colaboração multidisciplinar na experiência de parceiros dentro do Portal do Parceiro.",
  },
];

export interface ImpactPoint {
  title: string;
  description: string;
}

export const IFOOD_IMPACT: ImpactPoint[] = [
  {
    title: "Portal do Parceiro & Extranet de Catálogo",
    description:
      "Desenvolvimento e evolução de interfaces web e ferramentas internas de backoffice para operação de varejo alimentar em grande escala.",
  },
  {
    title: "Migração AngularJS → React + TypeScript",
    description:
      "Modernização incremental de fluxos legados, criação de componentes reutilizáveis e elevação da consistência visual e técnica.",
  },
  {
    title: "App Separador (Groceries)",
    description:
      "Atuação em fluxos de separação de pedidos e leitura de códigos de barras usados diretamente na operação física de lojas.",
  },
  {
    title: "Qualidade & Code Review",
    description:
      "235 merge requests e 204 aprovações registradas no GitLab entre 2022 e junho de 2026, com testes em Jest, Vitest, Testing Library e Cypress.",
  },
];

export const EDUCATION = {
  course: "Engenharia da Computação",
  institution: "Instituto Federal da Paraíba (IFPB)",
  status: "Ensino superior incompleto · curso em pausa",
};
