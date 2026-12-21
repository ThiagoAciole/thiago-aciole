import styled from "styled-components";
import { Card, Flex, Grid, Text } from "@radix-ui/themes";

export const TopBar = styled(Flex)`
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

export const Callout = styled.div<{ $accent: string }>`
  padding: 1rem 1.15rem;
  border-radius: var(--radius-3);
  background: var(--gray-3);
  border-left: 3px solid ${({ $accent }) => $accent};
`;

export const MetricsGrid = styled(Grid)`
  width: 100%;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
  margin-top: 0.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--gray-5);

  @media (min-width: 640px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const MetricBox = styled.div`
  padding: 0.35rem 0.25rem;
`;

export const MetricValue = styled(Text)`
  display: block;
  font-weight: 700;
  font-size: 1rem;
  color: var(--gray-12);
`;

export const MetricLabel = styled(Text)`
  display: block;
  font-size: 0.78rem;
  color: var(--gray-11);
`;

export const ArchList = styled.ul`
  margin: 0.75rem 0 0;
  padding-left: 1.15rem;
  display: grid;
  gap: 0.5rem;
  color: var(--gray-11);
  font-size: 0.875rem;
  line-height: 1.55;
`;

export const HighlightCards = styled(Grid)`
  grid-template-columns: 1fr;
  gap: 0.85rem;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const HighlightCard = styled(Card)`
  padding: 1.1rem 1.2rem;
`;

export const NavGrid = styled(Grid)`
  width: 100%;
  grid-template-columns: 1fr;
  gap: 0.75rem;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const NavProjectCard = styled(Card)<{ $align?: "start" | "end" }>`
  padding: 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  align-items: ${({ $align }) => ($align === "end" ? "flex-end" : "flex-start")};
  text-align: ${({ $align }) => ($align === "end" ? "right" : "left")};
  gap: 0.25rem;
  transition: border-color 0.15s ease;

  &:hover {
    border-color: var(--gray-8);
  }
`;
