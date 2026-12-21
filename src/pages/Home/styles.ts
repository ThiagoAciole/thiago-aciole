import styled from "styled-components";
import { Card, Flex, Grid, Text } from "@radix-ui/themes";

export const ProfilerWrapper = styled(Flex)`
  gap: 1rem;
  flex-direction: column;
  text-align: center;
  align-items: center;
`;

export const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--green-11);
  background: var(--green-3);
  border: 1px solid var(--green-6);
`;

export const NameWrapper = styled(Flex)`
  flex-direction: column;
  gap: 0.15rem;
`;

export const NameText = styled(Text)`
  font-weight: 800;
  font-size: clamp(1.5rem, 3vw, 1.95rem);
  color: var(--gray-12);
  letter-spacing: -0.02em;
`;

export const IdText = styled(Text)`
  color: var(--gray-11);
  font-size: 0.875rem;
  font-family: var(--font-mono);
`;

export const DescriptionText = styled(Text)`
  color: var(--gray-11);
  max-width: 600px;
  font-size: clamp(0.9rem, 1.8vw, 1rem);
  line-height: 1.6;
`;

export const InfoWrapper = styled(Flex)`
  gap: 0.65rem 1.25rem;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
`;

export const InfoItem = styled(Flex)`
  gap: 0.4rem;
  align-items: center;
  color: var(--gray-11);
  font-size: 0.875rem;
`;

export const HighlightGrid = styled(Grid)`
  width: 100%;
  grid-template-columns: 1fr;
  gap: 0.75rem;
  margin-top: 0.75rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--gray-5);

  @media (min-width: 560px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 820px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const HighlightItem = styled.div`
  text-align: center;
  padding: 0.4rem 0.5rem;
`;

export const HighlightValue = styled(Text)`
  display: block;
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--gray-12);
`;

export const HighlightLabel = styled(Text)`
  display: block;
  font-size: 0.78rem;
  color: var(--gray-11);
  margin-top: 0.15rem;
`;

export const ProjectsGrid = styled(Grid)`
  grid-template-columns: 1fr;
  gap: 1rem;
  width: 100%;

  @media (min-width: 720px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const ProjectCard = styled(Card)`
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1rem;
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: var(--gray-8);
    transform: translateY(-2px);
  }

  &:hover img {
    transform: scale(1.02);
  }
`;

export const ProjectBody = styled(Flex)`
  flex-direction: column;
  gap: 0.55rem;
  flex: 1;
  margin-top: 0.85rem;
`;

export const ProjectFooter = styled(Flex)`
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: 0.85rem;
  border-top: 1px solid var(--gray-5);
`;

export const Line = styled.div`
  width: 100%;
  height: 1px;
  background: var(--gray-5);
`;

export const ImpactList = styled.ul`
  margin: 0;
  padding-left: 1.15rem;
  display: grid;
  gap: 0.6rem;
  color: var(--gray-11);
  font-size: 0.83rem;
  line-height: 1.5;

  strong {
    color: var(--gray-12);
    font-weight: 600;
  }
`;

export const SkillChipGrid = styled(Grid)`
  grid-template-columns: 1fr;
  gap: 0.55rem;

  @media (min-width: 420px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const SkillChip = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.55rem 0.75rem;
  border-radius: var(--radius-2);
  background: var(--gray-3);
  border: 1px solid var(--gray-5);
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--gray-12);
`;

export const CtaContent = styled(Flex)`
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1rem;
`;
