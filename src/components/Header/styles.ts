import styled from "styled-components";
import { Button } from "@radix-ui/themes";

export const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 40;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 0.85rem 1.25rem;
  border-bottom: 1px solid var(--gray-6);
  background-color: color-mix(in srgb, var(--color-background) 85%, transparent);
  backdrop-filter: blur(12px);
  gap: 0.75rem;

  @media (min-width: 768px) {
    padding: 0.9rem 2rem;
  }
`;

export const LeftSlot = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  justify-self: start;
`;

export const NavLinks = styled.nav`
  display: none;
  align-items: center;
  gap: 1rem;

  @media (min-width: 768px) {
    display: flex;
  }
`;

export const NavLinkItem = styled.a`
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--gray-11);
  transition: color 0.15s ease;

  &:hover {
    color: var(--gray-12);
  }
`;

export const LogoLink = styled.span`
  display: inline-flex;
  align-items: center;
  justify-self: center;
`;

export const RightSlot = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  justify-self: end;
`;

export const ResumeLabel = styled.span`
  display: none;

  @media (min-width: 480px) {
    display: inline;
  }
`;

export const ThemeButton = styled(Button)`
  cursor: pointer;
  color: var(--gray-12);
  padding: 0.5rem;
`;
