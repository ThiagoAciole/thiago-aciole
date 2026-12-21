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
  RiSmartphoneLine,
} from "@remixicon/react";
import { Link } from "react-router-dom";
import { ProjectCardPreview } from "../../components/ProjectCardPreview";
import { EDUCATION, EXPERIENCES, IFOOD_META } from "../../data/experience";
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
  CompanyMeta,
  ContentContainer,
  CtaHeading,
  CtaSpotlight,
  EducationBar,
  ExperienceCard,
  ExperienceHeader,
  Eyebrow,
  FilterPill,
  FilterRow,
  HeroBackdrop,
  HeroInner,
  HeroRole,
  HeroSubtitle,
  HeroTitle,
  IconCircle,
  IconMedallion,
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
  TagRow,
  TechItem,
  TechStrip,
  TimelineDate,
  TimelineDot,
  TimelineHeader,
  TimelineHighlights,
  TimelineRole,
  TimelineRoleItem,
  TimelineSummary,
  TimelineTrack,
} from "./styles";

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
          <AvatarHalo>
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              onError={(event) => {
                const img = event.currentTarget;
                if (!img.src.endsWith("/profiler.png")) {
                  img.src = "/profiler.png";
                }
              }}
            />
          </AvatarHalo>

          <HeroTitle>{PROFILE.name}</HeroTitle>
          <HeroRole>Engenheiro de Software Frontend</HeroRole>

          <HeroSubtitle style={{ maxWidth: 600 }}>
            Quase 5 anos de experiência no iFood, começando em Product Design
            até Engenharia Frontend (i10). Trabalho com React, TypeScript e
            Design Systems, além de projetos pessoais em Android (Kotlin/C++),
            desktop Linux e ferramentas para IA.
          </HeroSubtitle>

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
        </HeroInner>
      </HeroBackdrop>

      <ContentContainer>
        {/* TECNOLOGIAS */}
        <SectionBlock aria-label="Tecnologias principais">
          <Eyebrow>Tecnologias</Eyebrow>
          <TechStrip>
            {TECH_LOGOS.map((tech) => (
              <TechItem key={tech.name} title={tech.name}>
                <img src={tech.src} alt="" aria-hidden="true" loading="lazy" />
                <span>{tech.name}</span>
              </TechItem>
            ))}
          </TechStrip>
        </SectionBlock>

        {/* EXPERIÊNCIA NO IFOOD */}
        <SectionBlock id="experiencia">
          <SectionHeader>
            <SectionTitle>Experiência</SectionTitle>
            <SectionLead>
              Trajetória de quase 5 anos no iFood, de Product Design até
              Engenharia Frontend (i10).
            </SectionLead>
          </SectionHeader>

          <ExperienceCard>
            <ExperienceHeader>
              <CompanyLogo src={IFOOD_META.icon} alt={IFOOD_META.company} loading="lazy" />
              <CompanyMeta>
                <h3>{IFOOD_META.company}</h3>
                <span>
                  {IFOOD_META.period} · {IFOOD_META.location}
                </span>
              </CompanyMeta>
            </ExperienceHeader>

            <TimelineTrack>
              {EXPERIENCES.map((exp, idx) => (
                <TimelineRoleItem key={exp.title}>
                  <TimelineDot $current={idx === 0} aria-hidden="true" />
                  <TimelineHeader>
                    <TimelineRole>{exp.title}</TimelineRole>
                    <TimelineDate>{exp.period}</TimelineDate>
                  </TimelineHeader>
                  <TimelineSummary>{exp.summary}</TimelineSummary>

                  {exp.highlights.length > 0 && (
                    <TimelineHighlights>
                      {exp.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </TimelineHighlights>
                  )}

                  {exp.tags && exp.tags.length > 0 && (
                    <TagRow>
                      {exp.tags.map((tag) => (
                        <StackTag key={tag}>{tag}</StackTag>
                      ))}
                    </TagRow>
                  )}
                </TimelineRoleItem>
              ))}
            </TimelineTrack>
          </ExperienceCard>

          <EducationBar style={{ maxWidth: 880 }}>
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

        {/* PROJETOS */}
        <SectionBlock id="projetos">
          <SectionHeader>
            <SectionTitle>Projetos</SectionTitle>
            <SectionLead>
              Alguns projetos pessoais e estudos técnicos com página dedicada.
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

        {/* STACK */}
        <SectionBlock id="stack">
          <SectionHeader>
            <SectionTitle>Stack</SectionTitle>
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

        {/* CONTATO */}
        <CtaSpotlight id="contato">
          <CtaHeading>Contato</CtaHeading>

          <SectionLead style={{ maxWidth: 520 }}>
            Aberto a novas oportunidades em Engenharia Frontend e Full-Stack —
            remoto ou híbrido em Campina Grande, PB.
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

            <SecondaryLinkPill
              href={PROFILE.social.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <RiGithubFill size={17} />
              GitHub
            </SecondaryLinkPill>
          </PillActions>
        </CtaSpotlight>
      </ContentContainer>
    </PageShell>
  );
}
