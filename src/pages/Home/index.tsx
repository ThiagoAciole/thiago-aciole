import { Fragment, useEffect, useState } from "react";
import { Badge, Button, Flex, IconButton, Tabs, Text } from "@radix-ui/themes";
import {
  RiArrowRightLine,
  RiBarChartBoxLine,
  RiBriefcase4Line,
  RiBuildingLine,
  RiCheckLine,
  RiCodeSSlashLine,
  RiDownloadLine,
  RiGithubFill,
  RiGraduationCapLine,
  RiLinkedinFill,
  RiMailLine,
  RiMapPinLine,
  RiStackLine,
} from "@remixicon/react";
import { Link } from "react-router-dom";
import { AppWrapper, ContentGrid } from "../../app/styles";
import {
  AvatarProfiler,
  ButtonGroup,
  CardContainer,
  LineExperience,
} from "../../components";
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
  CtaContent,
  DescriptionText,
  HighlightGrid,
  HighlightItem,
  HighlightLabel,
  HighlightValue,
  IdText,
  ImpactList,
  InfoItem,
  InfoWrapper,
  Line,
  NameText,
  NameWrapper,
  ProfilerWrapper,
  ProjectBody,
  ProjectCard,
  ProjectFooter,
  ProjectsGrid,
  SkillChip,
  SkillChipGrid,
  StatusBadge,
} from "./styles";

const IFOOD_ICON = "https://t.ctcdn.com.br/0th0X8ke689lXvUHR-b5z7zM1cw=/i489933.jpeg";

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
    <AppWrapper>
      {/* Hero / Profiler */}
      <CardContainer>
        <ProfilerWrapper>
          <StatusBadge>
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availability.badge}</span>
          </StatusBadge>

          <AvatarProfiler />

          <NameWrapper>
            <NameText as="div">{PROFILE.name}</NameText>
            <IdText as="div">{PROFILE.handle}</IdText>
          </NameWrapper>

          <DescriptionText as="div">{PROFILE.summary}</DescriptionText>

          <InfoWrapper>
            <InfoItem>
              <RiBuildingLine size={16} />
              <span>Ex-iFood · ~5 anos</span>
            </InfoItem>
            <InfoItem>
              <RiMapPinLine size={16} />
              <span>{PROFILE.availability.detail}</span>
            </InfoItem>
          </InfoWrapper>

          <Flex gap="3" wrap="wrap" justify="center">
            <Button size="3" variant="solid" highContrast asChild>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={PROFILE.resumeFileName}
              >
                <RiDownloadLine size={17} />
                Baixar Currículo (PDF)
              </a>
            </Button>

            <Button size="3" variant="soft" color="gray" onClick={handleCopyEmail}>
              {copied ? <RiCheckLine size={17} /> : <RiMailLine size={17} />}
              {copied ? "E-mail copiado!" : "Copiar E-mail"}
            </Button>
          </Flex>

          <ButtonGroup />

          <HighlightGrid>
            {PROFILE.highlights.map((item) => (
              <HighlightItem key={item.value}>
                <HighlightValue>{item.value}</HighlightValue>
                <HighlightLabel>{item.label}</HighlightLabel>
              </HighlightItem>
            ))}
          </HighlightGrid>
        </ProfilerWrapper>
      </CardContainer>

      {/* Featured Projects */}
      <CardContainer
        id="projetos"
        title="Projetos em Destaque"
        icon={<RiStackLine size={18} />}
      >
        <Tabs.Root
          value={filter}
          onValueChange={(value) =>
            setFilter(value as "Todos" | ProjectCategory)
          }
        >
          <Tabs.List
            justify="center"
            wrap="wrap"
            style={{ marginBottom: "1.25rem" }}
          >
            {PROJECT_FILTERS.map((cat) => (
              <Tabs.Trigger key={cat} value={cat}>
                {cat}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </Tabs.Root>

        <ProjectsGrid>
          {visibleProjects.map((project) => (
            <ProjectCard key={project.slug} size="2" variant="surface">
              <Flex direction="column" height="100%">
                <Link
                  to={`/projetos/${project.slug}`}
                  aria-label={`Ver apresentação do projeto ${project.title}`}
                >
                  <ProjectCardPreview project={project} />
                </Link>

                <ProjectBody>
                  <Flex align="center" justify="between" gap="2">
                    <Badge color="gray" variant="soft" size="1">
                      {project.category}
                    </Badge>
                    <Text
                      size="1"
                      style={{ color: "var(--gray-10)", fontFamily: "var(--font-mono)" }}
                    >
                      {project.year}
                    </Text>
                  </Flex>

                  <Link to={`/projetos/${project.slug}`}>
                    <Text
                      as="div"
                      size="4"
                      weight="bold"
                      style={{ color: "var(--gray-12)" }}
                    >
                      {project.title}
                    </Text>
                  </Link>

                  <Text
                    as="div"
                    size="2"
                    style={{ color: "var(--gray-11)", lineHeight: 1.5 }}
                  >
                    {project.shortPitch}
                  </Text>

                  <Flex gap="1" wrap="wrap" mt="1">
                    {project.stack.slice(0, 4).map((tech) => (
                      <Badge key={tech} color="gray" variant="outline" size="1">
                        {tech}
                      </Badge>
                    ))}
                  </Flex>
                </ProjectBody>

                <ProjectFooter>
                  <Button variant="ghost" color="gray" size="2" highContrast asChild>
                    <Link to={`/projetos/${project.slug}`}>
                      Ver apresentação
                      <RiArrowRightLine size={15} />
                    </Link>
                  </Button>

                  <IconButton
                    variant="ghost"
                    color="gray"
                    size="2"
                    asChild
                    aria-label={`Repositório GitHub de ${project.title}`}
                  >
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <RiGithubFill size={18} />
                    </a>
                  </IconButton>
                </ProjectFooter>
              </Flex>
            </ProjectCard>
          ))}
        </ProjectsGrid>
      </CardContainer>

      {/* Experience & Skills (original 2-column grid) */}
      <ContentGrid>
        <CardContainer
          id="experiencia"
          title="Experiência"
          icon={<RiBriefcase4Line size={18} />}
        >
          <Flex gap="4" direction="column">
            {EXPERIENCES.map((exp, index) => (
              <Fragment key={exp.title}>
                {index !== 0 && <Line />}
                <LineExperience
                  job={exp.title}
                  company={exp.company}
                  date={exp.period}
                  icon={IFOOD_ICON}
                  summary={exp.summary}
                />
              </Fragment>
            ))}

            <Line />

            <div>
              <Text
                as="div"
                size="2"
                weight="bold"
                mb="2"
                style={{ color: "var(--gray-12)" }}
              >
                Principais entregas no iFood
              </Text>
              <ImpactList>
                {IFOOD_IMPACT.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}:</strong> {item.description}
                  </li>
                ))}
              </ImpactList>
            </div>

            <Line />

            <Flex gap="2" align="start">
              <RiGraduationCapLine
                size={18}
                style={{ color: "var(--gray-11)", marginTop: 2, flexShrink: 0 }}
              />
              <div>
                <Text as="div" size="2" weight="bold" style={{ color: "var(--gray-12)" }}>
                  {EDUCATION.course}
                </Text>
                <Text as="div" size="1" style={{ color: "var(--gray-11)" }}>
                  {EDUCATION.institution} · {EDUCATION.status}
                </Text>
              </div>
            </Flex>
          </Flex>
        </CardContainer>

        <CardContainer
          id="stack"
          title="Skills & Stack"
          icon={<RiBarChartBoxLine size={18} />}
        >
          <Tabs.Root defaultValue={SKILL_GROUPS[0].id}>
            <Tabs.List justify="center" wrap="wrap" style={{ marginBottom: "1.25rem" }}>
              {SKILL_GROUPS.map((group) => (
                <Tabs.Trigger key={group.id} value={group.id}>
                  {group.id === "frontend"
                    ? "Frontend"
                    : group.id === "design"
                      ? "Design & UX"
                      : group.id === "mobile"
                        ? "Mobile"
                        : "Backend & QA"}
                </Tabs.Trigger>
              ))}
            </Tabs.List>

            {SKILL_GROUPS.map((group) => (
              <Tabs.Content key={group.id} value={group.id}>
                <Flex direction="column" gap="3">
                  <Text
                    as="div"
                    size="2"
                    style={{ color: "var(--gray-11)", textAlign: "center" }}
                  >
                    {group.description}
                  </Text>
                  <SkillChipGrid>
                    {group.skills.map((skill) => (
                      <SkillChip key={skill}>
                        <span>{skill}</span>
                        <RiCodeSSlashLine
                          size={14}
                          style={{ color: "var(--gray-9)", flexShrink: 0 }}
                        />
                      </SkillChip>
                    ))}
                  </SkillChipGrid>
                </Flex>
              </Tabs.Content>
            ))}
          </Tabs.Root>
        </CardContainer>
      </ContentGrid>

      {/* Recruiter CTA */}
      <CardContainer id="contato">
        <CtaContent>
          <Text
            as="div"
            size="5"
            weight="bold"
            style={{ color: "var(--gray-12)", maxWidth: 620 }}
          >
            Buscando um engenheiro frontend com base em Product Design e entrega ponta a ponta?
          </Text>
          <Text as="div" size="2" style={{ color: "var(--gray-11)", maxWidth: 520 }}>
            Estou disponível para oportunidades remotas ou híbridas (Campina Grande, PB). Meu currículo atualizado está a um clique.
          </Text>
          <Flex gap="3" wrap="wrap" justify="center">
            <Button size="3" variant="solid" highContrast asChild>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={PROFILE.resumeFileName}
              >
                <RiDownloadLine size={17} />
                Baixar Currículo (PDF)
              </a>
            </Button>
            <Button size="3" variant="soft" color="gray" asChild>
              <a
                href={PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <RiLinkedinFill size={17} />
                LinkedIn
              </a>
            </Button>
            <Button size="3" variant="soft" color="gray" asChild>
              <a href={`mailto:${PROFILE.email}`}>
                <RiMailLine size={17} />
                Enviar E-mail
              </a>
            </Button>
            <Button size="3" variant="soft" color="gray" asChild>
              <a
                href={PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <RiGithubFill size={17} />
                GitHub
              </a>
            </Button>
          </Flex>
        </CtaContent>
      </CardContainer>
    </AppWrapper>
  );
}
