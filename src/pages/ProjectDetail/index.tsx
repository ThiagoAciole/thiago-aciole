import { useEffect } from "react";
import { Badge, Button, Flex, Heading, Text } from "@radix-ui/themes";
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiCpuLine,
  RiDownloadLine,
  RiExternalLinkLine,
  RiFlagLine,
  RiGithubFill,
  RiLayoutLine,
  RiLinkedinFill,
  RiMailLine,
  RiSparklingLine,
  RiToolsLine,
} from "@remixicon/react";
import { Link, useParams } from "react-router-dom";
import { AppWrapper, ContentGrid } from "../../app/styles";
import { CardContainer } from "../../components";
import { PROFILE } from "../../data/profile";
import { getProjectBySlug, PROJECTS } from "../../data/projects";
import { AcioleUIShowcase } from "./showcases/AcioleUIShowcase";
import { ApolOSShowcase } from "./showcases/ApolOSShowcase";
import { EnxuTokenShowcase } from "./showcases/EnxuTokenShowcase";
import { GalleryShowcase } from "./showcases/GalleryShowcase";
import {
  ArchList,
  Callout,
  HighlightCard,
  HighlightCards,
  MetricBox,
  MetricLabel,
  MetricsGrid,
  MetricValue,
  NavGrid,
  NavProjectCard,
  TopBar,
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
      <AppWrapper>
        <CardContainer>
          <Flex direction="column" align="center" gap="4" py="5">
            <Heading size="6">Projeto não encontrado</Heading>
            <Text size="2" style={{ color: "var(--gray-11)" }}>
              O endereço solicitado não corresponde a nenhum estudo de caso ativo.
            </Text>
            <Button variant="solid" highContrast asChild>
              <Link to="/#projetos">
                <RiArrowLeftLine size={16} />
                Voltar para projetos
              </Link>
            </Button>
          </Flex>
        </CardContainer>
      </AppWrapper>
    );
  }

  const currentIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <AppWrapper>
      <TopBar>
        <Button variant="ghost" color="gray" size="2" asChild>
          <Link to="/#projetos">
            <RiArrowLeftLine size={16} />
            Todos os projetos
          </Link>
        </Button>

        <Flex align="center" gap="2">
          <Badge color="gray" variant="soft">
            {project.category}
          </Badge>
          <Text
            size="2"
            style={{ color: "var(--gray-10)", fontFamily: "var(--font-mono)" }}
          >
            {project.year}
          </Text>
        </Flex>
      </TopBar>

      {/* Hero Card */}
      <CardContainer>
        <Flex direction="column" gap="4">
          <div>
            <Text
              as="div"
              size="1"
              weight="bold"
              style={{
                color: "var(--gray-11)",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                marginBottom: "0.35rem",
              }}
            >
              {project.role}
            </Text>
            <Heading size="8" style={{ letterSpacing: "-0.02em", color: "var(--gray-12)" }}>
              {project.title}
            </Heading>
            <Text
              as="p"
              size="4"
              mt="2"
              style={{ color: "var(--gray-11)", margin: "0.5rem 0 0", maxWidth: 720 }}
            >
              {project.tagline}
            </Text>
          </div>

          <Callout $accent={project.accent}>
            <Text as="div" size="1" weight="bold" mb="1" style={{ color: "var(--gray-12)" }}>
              Conexão com minha trajetória & por que este projeto importa
            </Text>
            <Text as="div" size="2" style={{ color: "var(--gray-11)", lineHeight: 1.55 }}>
              {project.connectionToExperience}
            </Text>
          </Callout>

          <Flex gap="3" wrap="wrap">
            <Button size="3" variant="solid" highContrast asChild>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <RiGithubFill size={17} />
                Ver código no GitHub
                <RiExternalLinkLine size={14} />
              </a>
            </Button>

            {project.liveUrl && (
              <Button size="3" variant="soft" color="gray" asChild>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <RiExternalLinkLine size={16} />
                  Demo ao vivo
                </a>
              </Button>
            )}

            <Button size="3" variant="outline" color="gray" asChild>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={PROFILE.resumeFileName}
              >
                <RiDownloadLine size={16} />
                Baixar Currículo
              </a>
            </Button>
          </Flex>

          <MetricsGrid>
            {project.metrics.map((metric) => (
              <MetricBox key={metric.label}>
                <MetricValue>{metric.value}</MetricValue>
                <MetricLabel>{metric.label}</MetricLabel>
              </MetricBox>
            ))}
          </MetricsGrid>
        </Flex>
      </CardContainer>

      {/* Visual / Interactive Showcase */}
      <CardContainer
        title="Apresentação"
        icon={<RiLayoutLine size={18} />}
        align="start"
      >
        {project.showcaseType === "gallery" && <GalleryShowcase project={project} />}
        {project.showcaseType === "acioleui" && (
          <AcioleUIShowcase liveUrl={project.liveUrl} />
        )}
        {project.showcaseType === "enxutoken" && <EnxuTokenShowcase />}
        {project.showcaseType === "apolos" && <ApolOSShowcase />}
      </CardContainer>

      {/* Challenge & Solution */}
      <ContentGrid>
        <CardContainer
          title="Contexto & Desafio"
          icon={<RiFlagLine size={18} />}
          align="start"
        >
          <Text as="p" size="2" style={{ color: "var(--gray-11)", lineHeight: 1.65, margin: 0 }}>
            {project.challenge}
          </Text>
        </CardContainer>

        <CardContainer
          title="Solução & Arquitetura"
          icon={<RiCpuLine size={18} />}
          align="start"
        >
          <Text as="p" size="2" style={{ color: "var(--gray-11)", lineHeight: 1.65, margin: 0 }}>
            {project.solution}
          </Text>
          <ArchList>
            {project.architecture.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ArchList>
        </CardContainer>
      </ContentGrid>

      {/* Highlights & Stack */}
      <CardContainer
        title="Destaques de Engenharia"
        icon={<RiSparklingLine size={18} />}
        align="start"
      >
        <Flex direction="column" gap="4">
          <HighlightCards>
            {project.highlights.map((item, idx) => (
              <HighlightCard key={item.title} variant="surface" size="2">
                <Text
                  as="div"
                  size="1"
                  style={{
                    color: "var(--gray-10)",
                    fontFamily: "var(--font-mono)",
                    marginBottom: "0.25rem",
                  }}
                >
                  0{idx + 1}
                </Text>
                <Text as="div" size="3" weight="bold" mb="1" style={{ color: "var(--gray-12)" }}>
                  {item.title}
                </Text>
                <Text as="div" size="2" style={{ color: "var(--gray-11)", lineHeight: 1.55 }}>
                  {item.description}
                </Text>
              </HighlightCard>
            ))}
          </HighlightCards>

          <Flex direction="column" gap="2">
            <Flex align="center" gap="2">
              <RiToolsLine size={16} style={{ color: "var(--gray-11)" }} />
              <Text size="2" weight="bold" style={{ color: "var(--gray-12)" }}>
                Stack utilizada
              </Text>
            </Flex>
            <Flex gap="2" wrap="wrap">
              {project.stack.map((tech) => (
                <Badge key={tech} color="gray" variant="soft" size="2">
                  {tech}
                </Badge>
              ))}
            </Flex>
          </Flex>
        </Flex>
      </CardContainer>

      {/* Prev / Next Navigation + Recruiter CTA */}
      <NavGrid>
        <Link to={`/projetos/${prevProject.slug}`}>
          <NavProjectCard variant="surface" size="2" $align="start">
            <Flex align="center" gap="1" style={{ color: "var(--gray-11)", fontSize: "0.78rem" }}>
              <RiArrowLeftLine size={14} />
              Projeto anterior
            </Flex>
            <Text size="3" weight="bold" style={{ color: "var(--gray-12)" }}>
              {prevProject.title}
            </Text>
          </NavProjectCard>
        </Link>

        <Link to={`/projetos/${nextProject.slug}`}>
          <NavProjectCard variant="surface" size="2" $align="end">
            <Flex align="center" gap="1" style={{ color: "var(--gray-11)", fontSize: "0.78rem" }}>
              Próximo projeto
              <RiArrowRightLine size={14} />
            </Flex>
            <Text size="3" weight="bold" style={{ color: "var(--gray-12)" }}>
              {nextProject.title}
            </Text>
          </NavProjectCard>
        </Link>
      </NavGrid>

      <CardContainer>
        <Flex direction="column" align="center" gap="3" style={{ textAlign: "center" }}>
          <Text size="4" weight="bold" style={{ color: "var(--gray-12)" }}>
            Curtiu o projeto? Vamos conversar.
          </Text>
          <Flex gap="3" wrap="wrap" justify="center">
            <Button size="2" variant="solid" highContrast asChild>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={PROFILE.resumeFileName}
              >
                <RiDownloadLine size={15} />
                Baixar Currículo (PDF)
              </a>
            </Button>
            <Button size="2" variant="soft" color="gray" asChild>
              <a
                href={PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <RiLinkedinFill size={15} />
                LinkedIn
              </a>
            </Button>
            <Button size="2" variant="soft" color="gray" asChild>
              <a href={`mailto:${PROFILE.email}`}>
                <RiMailLine size={15} />
                {PROFILE.email}
              </a>
            </Button>
          </Flex>
        </Flex>
      </CardContainer>
    </AppWrapper>
  );
}
