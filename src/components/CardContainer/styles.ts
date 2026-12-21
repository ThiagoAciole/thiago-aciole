import styled from "styled-components";
import { Box, Card, Flex, Text } from "@radix-ui/themes";

export const StyledBox = styled(Box)`
  margin: 0 auto;
  width: 100%;
`;

export const StyledCard = styled(Card)`
  width: 100%;
  height: 100%;
  padding: 1.5rem;

  @media (min-width: 768px) {
    padding: 2rem;
  }
`;

export const TitleWrapper = styled(Flex)<{ $align?: "center" | "start" }>`
  align-items: center;
  justify-content: ${({ $align }) => ($align === "start" ? "flex-start" : "center")};
  flex-direction: row;
  gap: 8px;
  margin-bottom: 1.25rem;
`;

export const TitleText = styled(Text)`
  font-weight: 700;
  color: var(--gray-12);
`;
