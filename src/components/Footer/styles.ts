import styled from "styled-components";

export const StyledFooter = styled.footer`
  width: 100%;
  margin-top: 4rem;
  border-top: 1px solid var(--hairline);
`;

export const FooterInner = styled.div`
  max-width: 1080px;
  margin: 0 auto;
  padding: 2rem 1.25rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  @media (min-width: 640px) {
    flex-direction: row;
    padding: 2rem 1.75rem;
  }
`;

export const FooterCopy = styled.p`
  margin: 0;
  font-size: 0.85rem;
  color: var(--ink-subtle);
`;

export const FooterLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 1.25rem;
  flex-wrap: wrap;
  justify-content: center;
`;

export const FooterLink = styled.a`
  font-size: 0.85rem;
  color: var(--ink-muted);
  transition: color 0.15s ease;

  &:hover {
    color: var(--ink);
  }
`;
