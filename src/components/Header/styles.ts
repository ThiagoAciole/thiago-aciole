import styled from "styled-components";

export const HeaderOuter = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  width: 100%;
  height: 68px;
  border-bottom: 1px solid var(--hairline);
  background: var(--header-bg);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
`;

export const HeaderInner = styled.div`
  max-width: 1080px;
  height: 100%;
  margin: 0 auto;
  padding: 0 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  @media (min-width: 768px) {
    padding: 0 1.75rem;
  }
`;

export const LeftGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  min-width: 0;
`;

export const LogoLink = styled.span`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
`;

export const CenterNav = styled.nav`
  display: none;
  align-items: center;
  gap: 0.35rem;

  @media (min-width: 768px) {
    display: flex;
  }
`;

export const NavAnchor = styled.a`
  padding: 0.42rem 0.85rem;
  border-radius: 999px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--ink-muted);
  transition: color 0.18s ease, background-color 0.18s ease;

  &:hover {
    color: var(--ink);
    background: var(--surface-hover);
  }
`;

export const BackPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--ink-muted);
  border: 1px solid var(--hairline);
  background: var(--surface);
  transition: color 0.18s ease, border-color 0.18s ease, background 0.18s ease;

  &:hover {
    color: var(--ink);
    border-color: var(--hairline-strong);
    background: var(--surface-hover);
  }
`;

export const RightGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-shrink: 0;
`;

export const ResumePill = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  height: 38px;
  padding: 0 0.95rem;
  border-radius: 999px;
  border: 1px solid var(--hairline-strong);
  background: var(--surface);
  color: var(--ink);
  font-size: 0.84rem;
  font-weight: 600;
  transition: background-color 0.18s ease, border-color 0.18s ease, transform 0.18s ease;

  &:hover {
    background: var(--surface-hover);
    transform: translateY(-1px);
  }
`;

export const ResumeText = styled.span`
  display: none;

  @media (min-width: 480px) {
    display: inline;
  }
`;

export const ThemeToggle = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 999px;
  border: 1px solid var(--hairline);
  background: var(--surface);
  color: var(--ink-muted);
  transition: color 0.18s ease, background-color 0.18s ease, border-color 0.18s ease;

  &:hover {
    color: var(--ink);
    border-color: var(--hairline-strong);
    background: var(--surface-hover);
  }
`;
