import styled from "styled-components";
import { Avatar, Flex, Text } from "@radix-ui/themes";

export const ExperienceWrapper = styled(Flex)`
  align-items: flex-start;
  gap: 0.875rem;
  width: 100%;
`;

export const CompanyAvatar = styled(Avatar)`
  flex-shrink: 0;
  margin-top: 2px;
`;

export const InfoWrapper = styled(Flex)`
  flex-direction: column;
  width: 100%;
  gap: 0.2rem;
`;

export const HeaderWrapper = styled(Flex)`
  justify-content: space-between;
  align-items: baseline;
  width: 100%;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

export const CompanyName = styled(Text)`
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--gray-12);
`;

export const DateText = styled(Text)`
  font-size: 0.75rem;
  color: var(--gray-11);
  font-family: var(--font-mono);
`;

export const JobText = styled(Text)`
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--gray-12);
`;

export const SummaryText = styled(Text)`
  font-size: 0.8125rem;
  color: var(--gray-11);
  line-height: 1.5;
`;
