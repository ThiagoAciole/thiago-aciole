import { PROFILE } from "../../data/profile";
import { downloadResume } from "../../utils/downloadResume";
import {
  FooterCopy,
  FooterInner,
  FooterLink,
  FooterLinks,
  StyledFooter,
} from "./styles";

export const Footer = () => {
  return (
    <StyledFooter>
      <FooterInner>
        <FooterCopy>
          © {new Date().getFullYear()} {PROFILE.name} · Campina Grande, PB
        </FooterCopy>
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
            onClick={downloadResume}
          >
            Currículo PDF
          </FooterLink>
        </FooterLinks>
      </FooterInner>
    </StyledFooter>
  );
};
