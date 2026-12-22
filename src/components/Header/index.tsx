import {
  RiArrowLeftLine,
  RiDownloadLine,
  RiMoonFill,
  RiSunFill,
} from "@remixicon/react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { LogoDark, LogoLight } from "../../assets";
import { PROFILE } from "../../data/profile";
import { downloadResume } from "../../utils/downloadResume";
import {
  BackPill,
  CenterNav,
  HeaderInner,
  HeaderOuter,
  LeftGroup,
  LogoLink,
  NavAnchor,
  ResumePill,
  ResumeText,
  RightGroup,
  ThemeToggle,
} from "./styles";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const isDetail = pathname.startsWith("/projetos/");

  return (
    <HeaderOuter>
      <HeaderInner>
        <LeftGroup>
          <LogoLink>
            <Link to="/" aria-label="Ir para o início">
              <img
                src={theme === "dark" ? LogoDark : LogoLight}
                alt="Thiago Aciole"
                width={84}
              />
            </Link>
          </LogoLink>

          {isDetail && (
            <Link to="/#projetos" aria-label="Voltar aos projetos">
              <BackPill>
                <RiArrowLeftLine size={15} />
                <ResumeText>Projetos</ResumeText>
              </BackPill>
            </Link>
          )}
        </LeftGroup>

        {!isDetail && (
          <CenterNav aria-label="Navegação principal">
            <NavAnchor href="#inicio">Início</NavAnchor>
            <NavAnchor href="#experiencia">Experiência</NavAnchor>
            <NavAnchor href="#projetos">Projetos</NavAnchor>
            <NavAnchor href="#stack">Stack</NavAnchor>
            <NavAnchor href="#contato">Contato</NavAnchor>
          </CenterNav>
        )}

        <RightGroup>
          <ResumePill
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={downloadResume}
            aria-label="Baixar currículo em PDF"
          >
            <RiDownloadLine size={15} />
            <ResumeText>Currículo</ResumeText>
          </ResumePill>

          <ThemeToggle
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
            title={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
          >
            {theme === "dark" ? <RiSunFill size={17} /> : <RiMoonFill size={17} />}
          </ThemeToggle>
        </RightGroup>
      </HeaderInner>
    </HeaderOuter>
  );
}
