import { useEffect } from "react";
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiDownloadLine,
  RiExternalLinkLine,
  RiGithubFill,
  RiLinkedinFill,
  RiMailLine,
} from "@remixicon/react";
import { Link, useParams, type Location } from "react-router-dom";
import { InlineFormattedText } from "../../components/InlineFormattedText";
import { PROFILE } from "../../data/profile";
import { getProjectBySlug, PROJECTS, type ProjectCase } from "../../data/projects";
import { AcioleUIShowcase } from "./showcases/AcioleUIShowcase";
import { ApolOSShowcase } from "./showcases/ApolOSShowcase";
import { EnxuTokenShowcase } from "./showcases/EnxuTokenShowcase";
import { GalleryShowcase } from "./showcases/GalleryShowcase";
import {
  ActionRow,
  BreadcrumbRow,
  CalloutBar,
  CtaStrip,
  DetailContainer,
  DetailHero,
  DetailShell,
  DisplayTitle,
  Eyebrow,
  HighlightCard,
  HighlightsGrid,
  HeroContent,
  MetricCell,
  MetricsStrip,
  NavCard,
  NavGrid,
  NumTag,
  Panel,
  PrimaryPill,
  SecondaryPill,
  StackPill,
  StackRow,
  Tagline,
  TwoCol,
} from "./styles";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    document.title = project
      ? `${project.title} — ${PROFILE.name}`
      : `Projeto não encontrado — ${PROFILE.name}`;
  }, [project]);

  if (!project) {
    return (
      <DetailShell>
        <DetailContainer style={{ paddingTop: "5rem", alignItems: "center", textAlign: "center" }}>
          <DisplayTitle style={{ fontSize: "2rem" }}>Projeto não encontrado</DisplayTitle>
          <Tagline>O endereço solicitado não corresponde a nenhum estudo de caso ativo.</Tagline>
          <Link to="/#projetos">
            <PrimaryPill as="span">
              <RiArrowLeftLine size={16} />
              Voltar aos projetos
            </PrimaryPill>
          </Link>
        </DetailContainer>
      </DetailShell>
    );
  }

  return <ProjectDetailContent project={project} />;
}

interface ProjectDetailContentProps {
  project: ProjectCase;
  /** Quando renderizado dentro da gaveta, guarda a página de origem para que a navegação continue na gaveta. */
  backgroundLocation?: Location;
}

export function ProjectDetailContent({
  project,
  backgroundLocation,
}: ProjectDetailContentProps) {
  const currentIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const linkState = backgroundLocation ? { backgroundLocation } : undefined;

  return (
    <DetailShell>
      <DetailHero $accent={project.accent}>
        <HeroContent>
          <BreadcrumbRow>
            {!backgroundLocation && (
              <Link
                to="/#projetos"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  fontSize: "0.86rem",
                  color: "var(--ink-muted)",
                }}
              >
                <RiArrowLeftLine size={16} />
                Todos os projetos
              </Link>
            )}

            <Eyebrow>
              {project.category} · {project.year}
            </Eyebrow>
          </BreadcrumbRow>

          <div>
            <Eyebrow style={{ display: "block", marginBottom: "0.5rem" }}>
              {project.role}
            </Eyebrow>
            <DisplayTitle>{project.title}</DisplayTitle>
          </div>

          <Tagline>{project.tagline}</Tagline>

          <ActionRow>
            <PrimaryPill
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <RiGithubFill size={17} />
              Ver código no GitHub
              <RiExternalLinkLine size={14} />
            </PrimaryPill>

            {project.liveUrl && (
              <SecondaryPill
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <RiExternalLinkLine size={16} />
                Demo ao vivo
              </SecondaryPill>
            )}

            <SecondaryPill
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download={PROFILE.resumeFileName}
            >
              <RiDownloadLine size={16} />
              Baixar Currículo
            </SecondaryPill>
          </ActionRow>

          <MetricsStrip>
            {project.metrics.map((metric) => (
              <MetricCell key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </MetricCell>
            ))}
          </MetricsStrip>

          <CalloutBar $accent={project.accent}>
            <strong>Relação com minha experiência</strong>
            <p>
              <InlineFormattedText text={project.connectionToExperience} />
            </p>
          </CalloutBar>
        </HeroContent>
      </DetailHero>

      <DetailContainer>
        {/* Interactive Showcase */}
        <section aria-label="Apresentação visual do projeto">
          {project.showcaseType === "gallery" && <GalleryShowcase project={project} />}
          {project.showcaseType === "acioleui" && (
            <AcioleUIShowcase liveUrl={project.liveUrl} />
          )}
          {project.showcaseType === "enxutoken" && <EnxuTokenShowcase />}
          {project.showcaseType === "apolos" && <ApolOSShowcase />}
        </section>

        {/* Challenge & Solution */}
        <TwoCol>
          <Panel>
            <h2>Contexto & Desafio</h2>
            <p>
              <InlineFormattedText text={project.challenge} />
            </p>
          </Panel>

          <Panel>
            <h2>Solução & Arquitetura</h2>
            <p>
              <InlineFormattedText text={project.solution} />
            </p>
            <ul>
              {project.architecture.map((line) => (
                <li key={line}>
                  <InlineFormattedText text={line} />
                </li>
              ))}
            </ul>
          </Panel>
        </TwoCol>

        {/* Highlights */}
        <section style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <h2 style={{ margin: 0, fontSize: "1.5rem", fontWeight: 700, color: "var(--ink)" }}>
            Destaques técnicos
          </h2>

          <HighlightsGrid>
            {project.highlights.map((item, idx) => (
              <HighlightCard key={item.title}>
                <NumTag $accent={project.accent}>0{idx + 1}</NumTag>
                <h3>{item.title}</h3>
                <p>
                  <InlineFormattedText text={item.description} />
                </p>
              </HighlightCard>
            ))}
          </HighlightsGrid>
        </section>

        {/* Stack */}
        <section style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
          <h2 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 700, color: "var(--ink)" }}>
            Stack utilizada
          </h2>
          <StackRow>
            {project.stack.map((tech) => (
              <StackPill key={tech}>{tech}</StackPill>
            ))}
          </StackRow>
        </section>

        {/* Prev / Next */}
        <NavGrid>
          <Link to={`/projetos/${prevProject.slug}`} state={linkState}>
            <NavCard $align="start">
              <span>
                <RiArrowLeftLine size={14} />
                Projeto anterior
              </span>
              <strong>{prevProject.title}</strong>
            </NavCard>
          </Link>

          <Link to={`/projetos/${nextProject.slug}`} state={linkState}>
            <NavCard $align="end">
              <span>
                Próximo projeto
                <RiArrowRightLine size={14} />
              </span>
              <strong>{nextProject.title}</strong>
            </NavCard>
          </Link>
        </NavGrid>

        {/* Contact */}
        <CtaStrip>
          <h2>Quer saber mais sobre o projeto ou meu trabalho?</h2>
          <ActionRow style={{ justifyContent: "center" }}>
            <PrimaryPill
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download={PROFILE.resumeFileName}
            >
              <RiDownloadLine size={16} />
              Baixar Currículo (PDF)
            </PrimaryPill>
            <SecondaryPill
              href={PROFILE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <RiLinkedinFill size={16} />
              LinkedIn
            </SecondaryPill>
            <SecondaryPill href={`mailto:${PROFILE.email}`}>
              <RiMailLine size={16} />
              {PROFILE.email}
            </SecondaryPill>
          </ActionRow>
        </CtaStrip>
      </DetailContainer>
    </DetailShell>
  );
}
