import styled from "styled-components";

export const PageShell = styled.div`
  position: relative;
  overflow-x: clip;
`;

export const HeroBackdrop = styled.section`
  position: relative;
  padding: 4rem 1.25rem 3.5rem;
  background: var(--hero-glow);

  @media (min-width: 768px) {
    padding: 5.25rem 1.75rem 4.25rem;
  }
`;

export const HeroInner = styled.div`
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.5rem;
`;

export const AvatarHalo = styled.div`
  position: relative;
  padding: 4px;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--hairline-strong);
  box-shadow: 0 18px 40px -20px rgba(0, 0, 0, 0.65);

  img {
    width: 196px;
    height: 196px;
    border-radius: 999px;
    object-fit: cover;
    object-position: center 20%;
    display: block;

    @media (min-width: 768px) {
      width: 236px;
      height: 236px;
    }
  }
`;

export const HeroTitle = styled.h1`
  margin: 0;
  font-size: clamp(2rem, 4.4vw, 2.9rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: var(--ink);
  max-width: 740px;
`;

export const HeroRole = styled.p`
  margin: -0.9rem 0 0;
  font-size: clamp(1.05rem, 2.2vw, 1.25rem);
  font-weight: 600;
  color: var(--ink-muted);
`;

export const GradientText = styled.span`
  color: var(--ink);
`;

export const HeroSubtitle = styled.p`
  margin: 0;
  font-size: clamp(0.95rem, 1.8vw, 1.08rem);
  line-height: 1.65;
  color: var(--ink-muted);
  max-width: 640px;
`;

export const PillActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

export const PrimaryPill = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 48px;
  padding: 0 1.45rem;
  border-radius: 999px;
  background: var(--pill-primary-bg);
  color: var(--pill-primary-text);
  font-size: 0.92rem;
  font-weight: 700;
  transition: transform 0.18s ease, background-color 0.18s ease;

  &:hover {
    background: var(--pill-primary-hover);
    transform: translateY(-1px);
  }
`;

export const SecondaryPill = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 48px;
  padding: 0 1.4rem;
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  border: 1px solid var(--hairline-strong);
  font-size: 0.92rem;
  font-weight: 600;
  transition: transform 0.18s ease, background-color 0.18s ease, border-color 0.18s ease;

  &:hover {
    background: var(--surface-hover);
    transform: translateY(-1px);
  }
`;

export const SecondaryLinkPill = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 48px;
  padding: 0 1.4rem;
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  border: 1px solid var(--hairline-strong);
  font-size: 0.92rem;
  font-weight: 600;
  transition: transform 0.18s ease, background-color 0.18s ease;

  &:hover {
    background: var(--surface-hover);
    transform: translateY(-1px);
  }
`;

export const IconCircle = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink-muted);
  border: 1px solid var(--hairline);
  transition: color 0.18s ease, border-color 0.18s ease, background-color 0.18s ease, transform 0.18s ease;

  &:hover {
    color: var(--ink);
    border-color: var(--hairline-strong);
    background: var(--surface-hover);
    transform: translateY(-1px);
  }
`;

export const MetricsBar = styled.div`
  width: 100%;
  max-width: 880px;
  margin-top: 1.5rem;
  padding: 1.35rem 0;
  border-top: 1px solid var(--hairline);
  border-bottom: 1px solid var(--hairline);
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;

  @media (min-width: 720px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const MetricItem = styled.div`
  text-align: center;
`;

export const MetricValue = styled.div`
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--ink);
  letter-spacing: -0.01em;
`;

export const MetricLabel = styled.div`
  margin-top: 0.2rem;
  font-size: 0.78rem;
  color: var(--ink-subtle);
`;

export const ContentContainer = styled.div`
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 5rem;

  @media (min-width: 768px) {
    padding: 0 1.75rem;
    gap: 6rem;
  }
`;

export const SectionBlock = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  scroll-margin-top: 84px;
`;

export const SectionHeader = styled.div`
  text-align: center;
  max-width: 640px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
`;

export const Eyebrow = styled.span`
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--ink-subtle);
`;

export const SectionTitle = styled.h2`
  margin: 0;
  font-size: clamp(1.65rem, 3.2vw, 2.25rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--ink);
`;

export const SectionLead = styled.p`
  margin: 0;
  font-size: 0.96rem;
  color: var(--ink-muted);
  line-height: 1.6;
`;

export const TechStrip = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  max-width: 820px;
`;

export const TechItem = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 0.9rem;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--hairline);
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--ink-muted);
  transition: color 0.18s ease, border-color 0.18s ease, transform 0.18s ease;

  img {
    width: 18px;
    height: 18px;
    object-fit: contain;
  }

  &:hover {
    color: var(--ink);
    border-color: var(--hairline-strong);
    transform: translateY(-2px);
  }
`;

export const FilterRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
`;

export const FilterPill = styled.button<{ $active: boolean }>`
  height: 36px;
  padding: 0 1rem;
  border-radius: 999px;
  font-size: 0.84rem;
  font-weight: 600;
  border: 1px solid
    ${({ $active }) => ($active ? "var(--pill-primary-bg)" : "var(--hairline)")};
  background: ${({ $active }) =>
    $active ? "var(--pill-primary-bg)" : "var(--surface)"};
  color: ${({ $active }) =>
    $active ? "var(--pill-primary-text)" : "var(--ink-muted)"};
  transition: all 0.18s ease;

  &:hover {
    color: ${({ $active }) => ($active ? "var(--pill-primary-text)" : "var(--ink)")};
    border-color: ${({ $active }) =>
      $active ? "var(--pill-primary-bg)" : "var(--hairline-strong)"};
  }
`;

export const ProjectsGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;

  @media (min-width: 760px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const ProjectCardArticle = styled.article<{ $accent: string }>`
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--hairline);
  box-shadow: inset 0 1px 0 var(--inner-sheen), var(--card-shadow);
  transition: transform 0.25s ease, border-color 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: var(--hairline-strong);
  }

  &:hover .preview-inner {
    transform: translateY(-1px) scale(1.015);
  }
`;

export const ProjectCardBody = styled.div`
  padding: 1.35rem 1.5rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  flex: 1;
`;

export const ProjectMetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

export const ProjectEyebrow = styled.span`
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-subtle);
`;

export const ProjectTitle = styled.h3`
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink);
`;

export const ProjectDesc = styled.p`
  margin: 0;
  font-size: 0.89rem;
  line-height: 1.55;
  color: var(--ink-muted);
`;

export const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.25rem;
`;

export const StackTag = styled.span`
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--ink-muted);
  background: var(--surface-elevated);
  border: 1px solid var(--hairline);
`;

export const ProjectCardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid var(--hairline);
`;

export const CaseLink = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--ink);
  transition: gap 0.18s ease;

  &:hover {
    gap: 0.55rem;
  }
`;

export const ExperienceCard = styled.div`
  width: 100%;
  max-width: 880px;
  padding: 1.5rem;
  border-radius: 20px;
  background: var(--surface);
  border: 1px solid var(--hairline);
  box-shadow: inset 0 1px 0 var(--inner-sheen);

  @media (min-width: 768px) {
    padding: 2rem;
  }
`;

export const ExperienceHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--hairline);
`;

export const CompanyLogo = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  object-fit: cover;
  border: 1px solid var(--hairline);
  flex-shrink: 0;
`;

export const CompanyMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;

  h3 {
    margin: 0;
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--ink);
  }

  span {
    font-size: 0.84rem;
    color: var(--ink-muted);
  }
`;

export const TimelineTrack = styled.div`
  position: relative;
  margin-top: 1.5rem;
  margin-left: 23px;
  padding-left: 1.75rem;
  border-left: 1px solid var(--hairline-strong);
  display: flex;
  flex-direction: column;
  gap: 1.85rem;

  @media (max-width: 520px) {
    margin-left: 8px;
    padding-left: 1.35rem;
  }
`;

export const TimelineRoleItem = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
`;

export const TimelineDot = styled.span<{ $current?: boolean }>`
  position: absolute;
  left: calc(-1.75rem - 5px);
  top: 7px;
  width: 9px;
  height: 9px;
  border-radius: 999px;
  background: ${({ $current }) => ($current ? "var(--ink)" : "var(--surface)")};
  border: 2px solid
    ${({ $current }) => ($current ? "var(--ink)" : "var(--hairline-strong)")};

  @media (max-width: 520px) {
    left: calc(-1.35rem - 5px);
  }
`;

export const TimelineHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.25rem 1rem;
`;

export const TimelineRole = styled.h4`
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: var(--ink);
`;

export const TimelineDate = styled.span`
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--ink-subtle);
`;

export const TimelineSummary = styled.p`
  margin: 0;
  font-size: 0.9rem;
  color: var(--ink-muted);
  line-height: 1.58;
`;

export const TimelineHighlights = styled.ul`
  margin: 0.25rem 0 0;
  padding-left: 1.15rem;
  display: grid;
  gap: 0.4rem;
  font-size: 0.87rem;
  line-height: 1.55;
  color: var(--ink-muted);
`;

export const BentoGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;

  @media (min-width: 720px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
  }
`;

export const BentoCard = styled.div`
  position: relative;
  padding: 1.5rem;
  border-radius: 20px;
  background: var(--surface);
  border: 1px solid var(--hairline);
  box-shadow: inset 0 1px 0 var(--inner-sheen);
  overflow: hidden;
  transition: border-color 0.2s ease, transform 0.2s ease;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--gradient-accent-soft);
    opacity: 0;
    transition: opacity 0.25s ease;
    pointer-events: none;
  }

  &:hover {
    border-color: var(--hairline-strong);
    transform: translateY(-2px);
  }

  &:hover::before {
    opacity: 0.55;
  }

  > * {
    position: relative;
    z-index: 1;
  }
`;

export const IconMedallion = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--gradient-accent-soft);
  border: 1px solid var(--hairline-strong);
  color: var(--ink);
  margin-bottom: 0.95rem;
`;

export const BentoTitle = styled.h3`
  margin: 0 0 0.45rem;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--ink);
`;

export const BentoText = styled.p`
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.58;
  color: var(--ink-muted);
`;

export const EducationBar = styled.div`
  width: 100%;
  max-width: 860px;
  padding: 1.15rem 1.4rem;
  border-radius: 16px;
  background: var(--surface);
  border: 1px solid var(--hairline);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
`;

export const CtaSpotlight = styled.section`
  width: 100%;
  padding: 3rem 1.75rem;
  border-radius: 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.15rem;
  background: var(--surface);
  border: 1px solid var(--hairline);
  scroll-margin-top: 84px;
`;

export const CtaHeading = styled.h2`
  margin: 0;
  max-width: 560px;
  font-size: clamp(1.5rem, 3vw, 1.95rem);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.2;
  color: var(--ink);
`;
