import { useEffect, useState } from "react";
import {
  RiArrowRightUpLine,
  RiCheckLine,
  RiCodeBoxLine,
  RiDownloadLine,
  RiGithubFill,
  RiGraduationCapLine,
  RiLayoutMasonryLine,
  RiLinkedinFill,
  RiMailLine,
  RiPaletteLine,
  RiServerLine,
  RiShieldCheckLine,
  RiSmartphoneLine,
  RiSwapLine,
  RiStore2Line,
} from "@remixicon/react";
import { Link } from "react-router-dom";
import { ProjectCardPreview } from "../../components/ProjectCardPreview";
import { EDUCATION, EXPERIENCES, IFOOD_IMPACT } from "../../data/experience";
import { PROFILE } from "../../data/profile";
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
} from "../../data/projects";
import { SKILL_GROUPS } from "../../data/skills";
import {
  AvatarHalo,
  BentoCard,
  BentoGrid,
  BentoText,
  BentoTitle,
  CaseLink,
  CompanyLogo,
  ContentContainer,
  CtaHeading,
  CtaSpotlight,
  EducationBar,
  Eyebrow,
  FilterPill,
  FilterRow,
  GradientText,
  HeroBackdrop,
  HeroInner,
  HeroSubtitle,
  HeroTitle,
  IconCircle,
  IconMedallion,
  MetricItem,
  MetricLabel,
  MetricsBar,
  MetricValue,
  PageShell,
  PillActions,
  PrimaryPill,
  ProjectCardArticle,
  ProjectCardBody,
  ProjectCardFooter,
  ProjectDesc,
  ProjectEyebrow,
  ProjectMetaRow,
  ProjectsGrid,
  ProjectTitle,
  SecondaryLinkPill,
  SecondaryPill,
  SectionBlock,
  SectionHeader,
  SectionLead,
  SectionTitle,
  StackTag,
  StatusPill,
  TagRow,
  TechItem,
  TechStrip,
  Timeline,
  TimelineDate,
  TimelineHeader,
  TimelineRole,
  TimelineRow,
  TimelineSummary,
} from "./styles";

const IFOOD_ICON = "https://t.ctcdn.com.br/0th0X8ke689lXvUHR-b5z7zM1cw=/i489933.jpeg";

const TECH_LOGOS = [
  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "Vite", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" },
  { name: "Node.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "Kotlin", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg" },
  { name: "Android", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg" },
  { name: "C++", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
  { name: "Figma", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
  { name: "PostgreSQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "Docker", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { name: "Linux", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" },
];

const IMPACT_ICONS = [RiStore2Line, RiSwapLine, RiSmartphoneLine, RiShieldCheckLine];
const SKILL_ICONS: Record<string, typeof RiLayoutMasonryLine> = {
  frontend: RiCodeBoxLine,
  design: RiPaletteLine,
  mobile: RiSmartphoneLine,
  backend: RiServerLine,
};

export function HomePage() {
  const [filter, setFilter] = useState<"Todos" | ProjectCategory>("Todos");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = `${PROFILE.name} — Engenheiro de Software Frontend`;
  }, []);

  const visibleProjects =
    filter === "Todos"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  return (
    <PageShell>
      {/* HERO */}
      <HeroBackdrop id="inicio">
        <HeroInner>
          <StatusPill>
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availability.badge}</span>
          </StatusPill>

          <AvatarHalo>
            <img src={PROFILE.avatar} alt={PROFILE.name} />
          </AvatarHalo>

          <HeroTitle>
            Construo interfaces e produtos que{" "}
            <GradientText>escalam de verdade.</GradientText>
          </HeroTitle>

          <HeroSubtitle>{PROFILE.summary}</HeroSubtitle>

          <PillActions>
            <PrimaryPill
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download={PROFILE.resumeFileName}
            >
              <RiDownloadLine size={17} />
              Baixar Currículo (PDF)
            </PrimaryPill>

            <SecondaryPill type="button" onClick={handleCopyEmail}>
              {copied ? <RiCheckLine size={17} /> : <RiMailLine size={17} />}
              {copied ? "E-mail copiado!" : "Copiar E-mail"}
            </SecondaryPill>

            <IconCircle
              href={PROFILE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <RiLinkedinFill size={20} />
            </IconCircle>

            <IconCircle
              href={PROFILE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <RiGithubFill size={20} />
            </IconCircle>
          </PillActions>

          <MetricsBar>
            {PROFILE.highlights.map((item) => (
              <MetricItem key={item.value}>
                <MetricValue>{item.value}</MetricValue>
                <MetricLabel>{item.label}</MetricLabel>
              </MetricItem>
            ))}
          </MetricsBar>
        </HeroInner>
      </HeroBackdrop>

      <ContentContainer>
        {/* EXPERIÊNCIA COM */}
        <SectionBlock aria-label="Tecnologias principais">
          <Eyebrow>Experiência com</Eyebrow>
          <TechStrip>
            {TECH_LOGOS.map((tech) => (
              <TechItem key={tech.name} title={tech.name}>
                <img src={tech.src} alt="" aria-hidden="true" loading="lazy" />
                <span>{tech.name}</span>
              </TechItem>
            ))}
          </TechStrip>
        </SectionBlock>

        {/* PROJETOS */}
        <SectionBlock id="projetos">
          <SectionHeader>
            <Eyebrow>Portfólio selecionado</Eyebrow>
            <SectionTitle>Projetos em Destaque</SectionTitle>
            <SectionLead>
              Cada projeto possui uma página própria de apresentação detalhando
              decisões de arquitetura, interface e o que agrega para times de
              engenharia.
            </SectionLead>
          </SectionHeader>

          <FilterRow role="tablist" aria-label="Filtrar projetos por área">
            {PROJECT_FILTERS.map((cat) => (
              <FilterPill
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                $active={filter === cat}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </FilterPill>
            ))}
          </FilterRow>

          <ProjectsGrid>
            {visibleProjects.map((project) => (
              <ProjectCardArticle key={project.slug} $accent={project.accent}>
                <Link
                  to={`/projetos/${project.slug}`}
                  aria-label={`Abrir apresentação do projeto ${project.title}`}
                >
                  <ProjectCardPreview project={project} />
                </Link>

                <ProjectCardBody>
                  <ProjectMetaRow>
                    <ProjectEyebrow>
                      {project.category} · {project.year}
                    </ProjectEyebrow>
                  </ProjectMetaRow>

                  <Link to={`/projetos/${project.slug}`}>
                    <ProjectTitle>{project.title}</ProjectTitle>
                  </Link>

                  <ProjectDesc>{project.shortPitch}</ProjectDesc>

                  <TagRow>
                    {project.stack.slice(0, 4).map((tech) => (
                      <StackTag key={tech}>{tech}</StackTag>
                    ))}
                  </TagRow>

                  <ProjectCardFooter>
                    <Link to={`/projetos/${project.slug}`}>
                      <CaseLink>
                        Ver case
                        <RiArrowRightUpLine size={16} />
                      </CaseLink>
                    </Link>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub de ${project.title}`}
                      title={`Ver ${project.title} no GitHub`}
                      style={{ color: "var(--ink-muted)", display: "inline-flex" }}
                    >
                      <RiGithubFill size={19} />
                    </a>
                  </ProjectCardFooter>
                </ProjectCardBody>
              </ProjectCardArticle>
            ))}
          </ProjectsGrid>
        </SectionBlock>

        {/* EXPERIÊNCIA NO IFOOD */}
        <SectionBlock id="experiencia">
          <SectionHeader>
            <Eyebrow>Trajetória</Eyebrow>
            <SectionTitle>Experiência no iFood</SectionTitle>
            <SectionLead>
              Quase 5 anos construindo produtos para parceiros e operações de
              varejo alimentar — começando em Product Design até Frontend
              Engineer (i10).
            </SectionLead>
          </SectionHeader>

          <Timeline>
            {EXPERIENCES.map((exp) => (
              <TimelineRow key={exp.title}>
                <CompanyLogo src={IFOOD_ICON} alt={exp.company} loading="lazy" />
                <div>
                  <TimelineHeader>
                    <TimelineRole>{exp.title}</TimelineRole>
                    <TimelineDate>{exp.period}</TimelineDate>
                  </TimelineHeader>
                  <TimelineSummary>{exp.summary}</TimelineSummary>
                </div>
              </TimelineRow>
            ))}
          </Timeline>

          <BentoGrid>
            {IFOOD_IMPACT.map((item, idx) => {
              const Icon = IMPACT_ICONS[idx % IMPACT_ICONS.length];
              return (
                <BentoCard key={item.title}>
                  <IconMedallion>
                    <Icon size={19} />
                  </IconMedallion>
                  <BentoTitle>{item.title}</BentoTitle>
                  <BentoText>{item.description}</BentoText>
                </BentoCard>
              );
            })}
          </BentoGrid>

          <EducationBar>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <RiGraduationCapLine size={20} style={{ color: "var(--ink-muted)" }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--ink)" }}>
                  {EDUCATION.course}
                </div>
                <div style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>
                  {EDUCATION.institution}
                </div>
              </div>
            </div>
            <StackTag>{EDUCATION.status}</StackTag>
          </EducationBar>
        </SectionBlock>

        {/* STACK */}
        <SectionBlock id="stack">
          <SectionHeader>
            <Eyebrow>Competências</Eyebrow>
            <SectionTitle>Stack Técnica</SectionTitle>
            <SectionLead>
              Ferramentas que uso no dia a dia para tirar produtos do Figma e
              entregar em produção com qualidade.
            </SectionLead>
          </SectionHeader>

          <BentoGrid>
            {SKILL_GROUPS.map((group) => {
              const Icon = SKILL_ICONS[group.id] ?? RiLayoutMasonryLine;
              return (
                <BentoCard key={group.id}>
                  <IconMedallion>
                    <Icon size={19} />
                  </IconMedallion>
                  <BentoTitle>{group.title}</BentoTitle>
                  <BentoText style={{ marginBottom: "1rem" }}>
                    {group.description}
                  </BentoText>
                  <TagRow>
                    {group.skills.map((skill) => (
                      <StackTag key={skill}>{skill}</StackTag>
                    ))}
                  </TagRow>
                </BentoCard>
              );
            })}
          </BentoGrid>
        </SectionBlock>

        {/* CTA RECRUTADORES */}
        <CtaSpotlight id="contato">
          <StatusPill>
            <span className="status-dot" aria-hidden="true" />
            <span>Aberto a propostas · CLT ou PJ</span>
          </StatusPill>

          <CtaHeading>
            Pronto para somar no seu time de{" "}
            <GradientText>engenharia?</GradientText>
          </CtaHeading>

          <SectionLead style={{ maxWidth: 520 }}>
            Estou disponível para oportunidades remotas ou híbridas (Campina
            Grande, PB). Baixe meu currículo atualizado ou me chame direto.
          </SectionLead>

          <PillActions>
            <PrimaryPill
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download={PROFILE.resumeFileName}
            >
              <RiDownloadLine size={17} />
              Baixar Currículo (PDF)
            </PrimaryPill>

            <SecondaryPill type="button" onClick={handleCopyEmail}>
              {copied ? <RiCheckLine size={17} /> : <RiMailLine size={17} />}
              {copied ? "E-mail copiado!" : PROFILE.email}
            </SecondaryPill>

            <SecondaryLinkPill
              href={PROFILE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <RiLinkedinFill size={17} />
              LinkedIn
            </SecondaryLinkPill>
          </PillActions>
        </CtaSpotlight>
      </ContentContainer>
    </PageShell>
  );
}
