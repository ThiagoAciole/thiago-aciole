import type { ReactNode } from "react";
import { StyledBox, StyledCard, TitleText, TitleWrapper } from "./styles";

interface CardContainerProps {
  children: ReactNode;
  title?: string;
  icon?: ReactNode;
  id?: string;
  align?: "center" | "start";
}

export const CardContainer = ({
  children,
  title,
  icon,
  id,
  align = "center",
}: CardContainerProps) => {
  return (
    <StyledBox id={id}>
      <StyledCard size="2">
        {title && (
          <TitleWrapper $align={align}>
            {icon}
            <TitleText size="4">{title}</TitleText>
          </TitleWrapper>
        )}
        {children}
      </StyledCard>
    </StyledBox>
  );
};
