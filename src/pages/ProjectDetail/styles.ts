import styled from "styled-components";

export const DetailShell = styled.div`
  position: relative;
  overflow-x: clip;
`;

export const DetailHero = styled.section<{ $accent: string }>`
  padding: 3.25rem 1.25rem 2.75rem;
  background: radial-gradient(
    55% 65% at 50% 0%,
    ${({ $accent }) => $accent}22 0%,
    transparent 72%
  );

  @media (min-width: 768px) {
    padding: 4.25rem 1.75rem 3.25rem;
  }
`;

export const DetailContainer = styled.div`
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 3rem;

  @media (min-width: 768px) {
    padding: 0 1.75rem;
    gap: 3.5rem;
  }
`;

export const HeroContent = styled.div`
  max-width: 1080px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
`;

export const BreadcrumbRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

export const Eyebrow = styled.span`
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-subtle);
`;

export const DisplayTitle = styled.h1`
  margin: 0;
  font-size: clamp(2.25rem, 5vw, 3.45rem);
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.08;
  color: var(--ink);
`;

export const Tagline = styled.p`
  margin: 0;
  max-width: 720px;
  font-size: clamp(1rem, 2vw, 1.2rem);
  line-height: 1.55;
  color: var(--ink-muted);
`;

export const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

export const PrimaryPill = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  height: 46px;
  padding: 0 1.4rem;
  border-radius: 999px;
  background: var(--pill-primary-bg);
  color: var(--pill-primary-text);
  font-size: 0.9rem;
  font-weight: 700;
  transition: transform 0.18s ease, background-color 0.18s ease;

  &:hover {
    background: var(--pill-primary-hover);
    transform: translateY(-1px);
  }
`;

export const SecondaryPill = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  height: 46px;
  padding: 0 1.35rem;
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  border: 1px solid var(--hairline-strong);
  font-size: 0.9rem;
  font-weight: 600;
  transition: transform 0.18s ease, background-color 0.18s ease;

  &:hover {
    background: var(--surface-hover);
    transform: translateY(-1px);
  }
`;

export const MetricsStrip = styled.div`
  width: 100%;
  margin-top: 0.5rem;
  padding: 1.25rem 0;
  border-top: 1px solid var(--hairline);
  border-bottom: 1px solid var(--hairline);
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;

  @media (min-width: 720px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const MetricCell = styled.div`
  strong {
    display: block;
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--ink);
  }
  span {
    display: block;
    margin-top: 0.15rem;
    font-size: 0.78rem;
    color: var(--ink-subtle);
  }
`;

export const CalloutBar = styled.div<{ $accent: string }>`
  padding: 1.2rem 1.4rem;
  border-radius: 16px;
  background: var(--surface);
  border: 1px solid var(--hairline);
  border-left: 3px solid ${({ $accent }) => $accent};

  strong {
    display: block;
    font-size: 0.84rem;
    color: var(--ink);
    margin-bottom: 0.25rem;
  }

  p {
    margin: 0;
    font-size: 0.92rem;
    line-height: 1.58;
    color: var(--ink-muted);
  }
`;

export const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;

  @media (min-width: 760px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const Panel = styled.div`
  padding: 1.75rem;
  border-radius: 20px;
  background: var(--surface);
  border: 1px solid var(--hairline);

  h2 {
    margin: 0 0 0.75rem;
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--ink);
  }

  p {
    margin: 0;
    font-size: 0.92rem;
    line-height: 1.65;
    color: var(--ink-muted);
  }

  ul {
    margin: 0.9rem 0 0;
    padding-left: 1.15rem;
    display: grid;
    gap: 0.55rem;
    font-size: 0.86rem;
    line-height: 1.55;
    color: var(--ink-muted);
  }
`;

export const HighlightsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;

  @media (min-width: 680px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const HighlightCard = styled.div`
  padding: 1.4rem 1.5rem;
  border-radius: 18px;
  background: var(--surface);
  border: 1px solid var(--hairline);
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: var(--hairline-strong);
    transform: translateY(-2px);
  }

  h3 {
    margin: 0.35rem 0 0.45rem;
    font-size: 1.02rem;
    font-weight: 700;
    color: var(--ink);
  }

  p {
    margin: 0;
    font-size: 0.88rem;
    line-height: 1.58;
    color: var(--ink-muted);
  }
`;

export const NumTag = styled.span<{ $accent: string }>`
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  color: ${({ $accent }) => $accent};
`;

export const StackRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const StackPill = styled.span`
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--hairline);
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--ink-muted);
`;

export const NavGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const NavCard = styled.div<{ $align?: "start" | "end" }>`
  padding: 1.25rem 1.5rem;
  border-radius: 18px;
  background: var(--surface);
  border: 1px solid var(--hairline);
  display: flex;
  flex-direction: column;
  align-items: ${({ $align }) => ($align === "end" ? "flex-end" : "flex-start")};
  text-align: ${({ $align }) => ($align === "end" ? "right" : "left")};
  gap: 0.3rem;
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: var(--hairline-strong);
    transform: translateY(-2px);
  }

  span {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.78rem;
    color: var(--ink-subtle);
  }

  strong {
    font-size: 1.05rem;
    color: var(--ink);
  }
`;

export const CtaStrip = styled.div`
  padding: 2.5rem 1.75rem;
  border-radius: 24px;
  background: var(--cta-glow), var(--surface);
  border: 1px solid var(--hairline-strong);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.1rem;

  h2 {
    margin: 0;
    font-size: clamp(1.35rem, 2.8vw, 1.8rem);
    font-weight: 800;
    color: var(--ink);
  }
`;
