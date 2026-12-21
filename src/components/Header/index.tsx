import {
  RiArrowLeftLine,
  RiDownloadLine,
  RiMoonFill,
  RiSunFill,
} from "@remixicon/react";
import { Button } from "@radix-ui/themes";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { LogoDark, LogoLight } from "../../assets";
import { PROFILE } from "../../data/profile";
import {
  HeaderWrapper,
  LeftSlot,
  LogoLink,
  NavLinkItem,
  NavLinks,
  ResumeLabel,
  RightSlot,
  ThemeButton,
} from "./styles";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const isDetail = pathname.startsWith("/projetos/");

  return (
    <HeaderWrapper>
      <LeftSlot>
        {isDetail ? (
          <Button variant="ghost" color="gray" size="2" asChild>
            <Link to="/#projetos">
              <RiArrowLeftLine size={16} />
              Voltar
            </Link>
          </Button>
        ) : (
          <NavLinks aria-label="Navegação principal">
            <NavLinkItem href="#projetos">Projetos</NavLinkItem>
            <NavLinkItem href="#experiencia">Experiência</NavLinkItem>
          </NavLinks>
        )}
      </LeftSlot>

      <LogoLink>
        <Link to="/" aria-label="Ir para a página inicial">
          <img
            src={theme === "dark" ? LogoDark : LogoLight}
            alt="Thiago Aciole"
            width={116}
          />
        </Link>
      </LogoLink>

      <RightSlot>
        <Button variant="soft" color="gray" size="2" asChild>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download={PROFILE.resumeFileName}
            aria-label="Baixar currículo em PDF"
          >
            <RiDownloadLine size={15} />
            <ResumeLabel>Currículo</ResumeLabel>
          </a>
        </Button>

        <ThemeButton
          variant="soft"
          color="gray"
          size="2"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
        >
          {theme === "dark" ? <RiSunFill size={17} /> : <RiMoonFill size={17} />}
        </ThemeButton>
      </RightSlot>
    </HeaderWrapper>
  );
}
