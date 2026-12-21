import styled from "styled-components";
import { Flex, Grid } from "@radix-ui/themes";

export const AppWrapper = styled(Flex)`
  flex-direction: column;
  align-items: center;
  min-height: calc(100vh - 140px);
  padding: 1.5rem 1rem 2rem;
  max-width: 1000px;
  margin: 0 auto;
  gap: 1.25rem;

  @media (min-width: 768px) {
    padding: 2rem 1.25rem 2.5rem;
    gap: 1.5rem;
  }
`;

export const ContentGrid = styled(Grid)`
  grid-template-columns: 1fr;
  gap: 1.25rem;
  width: 100%;
  align-items: stretch;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
`;
