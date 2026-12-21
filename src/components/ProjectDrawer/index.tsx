import { useEffect, useRef } from "react";
import { RiCloseLine } from "@remixicon/react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getDrawerState } from "../../app/drawerState";
import { getProjectBySlug } from "../../data/projects";
import { ProjectDetailContent } from "../../pages/ProjectDetail";
import {
  DrawerBackdrop,
  DrawerBar,
  DrawerBody,
  DrawerCloseButton,
  DrawerGrabber,
  DrawerSheet,
} from "./styles";

/**
 * Detalhes do projeto abertos como gaveta que sobe de baixo para cima,
 * por cima da página de origem (a Home), no estilo de visualizadores como o Dribbble.
 */
export function ProjectDrawer() {
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const bodyRef = useRef<HTMLDivElement>(null);
  const { backgroundLocation } = getDrawerState(location.state);
  const project = slug ? getProjectBySlug(slug) : undefined;

  const returnTo = backgroundLocation
    ? `${backgroundLocation.pathname}${backgroundLocation.search}${backgroundLocation.hash}`
    : "/";

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        navigate(returnTo, { state: { keepScroll: true } });
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [navigate, returnTo]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  if (!project) return null;

  const close = () => navigate(returnTo, { state: { keepScroll: true } });

  return (
    <DrawerBackdrop onClick={close}>
      <DrawerSheet
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(event) => event.stopPropagation()}
      >
        <DrawerBar>
          <DrawerGrabber aria-hidden="true" />
          <DrawerCloseButton type="button" onClick={close}>
            <RiCloseLine size={17} />
            Fechar
          </DrawerCloseButton>
        </DrawerBar>

        <DrawerBody ref={bodyRef}>
          <ProjectDetailContent
            project={project}
            backgroundLocation={backgroundLocation}
          />
        </DrawerBody>
      </DrawerSheet>
    </DrawerBackdrop>
  );
}
