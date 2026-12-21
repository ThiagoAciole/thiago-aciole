import styled from "styled-components";
import { Box, Flex, Text } from "@radix-ui/themes";

export const StyledFooterBox = styled(Box)`
  margin-top: 2rem;
  padding: 1.5rem 1.25rem;
  border-top: 1px solid var(--gray-6);
`;

export const StyledFlex = styled(Flex)`
  max-width: 1000px;
  margin: 0 auto;
  align-items: center;
  justify-content: space-between;
  flex-direction: column;
  gap: 0.75rem;

  @media (min-width: 640px) {
    flex-direction: row;
  }
`;

export const StyledText = styled(Text)`
  font-size: 0.875rem;
  color: var(--gray-11);
`;

export const FooterLinks = styled(Flex)`
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
`;

export const FooterLink = styled.a`
  font-size: 0.875rem;
  color: var(--gray-11);
  transition: color 0.15s ease;

  &:hover {
    color: var(--gray-12);
  }
`;
