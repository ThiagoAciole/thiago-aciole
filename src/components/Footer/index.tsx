import { PROFILE } from "../../data/profile";
import {
  FooterLink,
  FooterLinks,
  StyledFlex,
  StyledFooterBox,
  StyledText,
} from "./styles";

export const Footer = () => {
  return (
    <StyledFooterBox>
      <StyledFlex>
        <StyledText>© {new Date().getFullYear()} {PROFILE.name}</StyledText>
        <FooterLinks>
          <FooterLink
            href={PROFILE.social.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </FooterLink>
          <FooterLink
            href={PROFILE.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </FooterLink>
          <FooterLink href={`mailto:${PROFILE.email}`}>E-mail</FooterLink>
          <FooterLink
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download={PROFILE.resumeFileName}
          >
            Currículo
          </FooterLink>
        </FooterLinks>
      </StyledFlex>
    </StyledFooterBox>
  );
};
