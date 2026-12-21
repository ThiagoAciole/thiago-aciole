import { useEffect, useState } from "react";
import styled from "styled-components";
import { RiCloseLine, RiZoomInLine } from "@remixicon/react";
import type { GalleryItem, ProjectCase } from "../../../data/projects";
import { useTheme } from "../../../context/ThemeContext";

const SegmentedRow = styled.div`
  display: inline-flex;
  align-self: center;
  padding: 4px;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--hairline);
  gap: 4px;
`;

const SegmentBtn = styled.button<{ $active: boolean }>`
  height: 34px;
  padding: 0 1.15rem;
  border-radius: 999px;
  border: 0;
  font-size: 0.84rem;
  font-weight: 600;
  background: ${({ $active }) => ($active ? "var(--pill-primary-bg)" : "transparent")};
  color: ${({ $active }) => ($active ? "var(--pill-primary-text)" : "var(--ink-muted)")};
  transition: all 0.18s ease;
`;

const ShowcaseStage = styled.div<{ $accent: string }>`
  position: relative;
  width: 100%;
  padding: 1.5rem;
  border-radius: 24px;
  background:
    radial-gradient(60% 70% at 50% 0%, ${({ $accent }) => $accent}24, transparent 70%),
    var(--surface);
  border: 1px solid var(--hairline);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  box-shadow: var(--card-shadow);

  @media (min-width: 768px) {
    padding: 2.25rem;
  }
`;

const BrowserWindow = styled.button`
  position: relative;
  width: 100%;
  padding: 0;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #0d0d10;
  box-shadow: var(--stage-shadow);
  cursor: zoom-in;
  text-align: left;

  img {
    width: 100%;
    max-height: 540px;
    object-fit: cover;
    object-position: top center;
  }
`;

const WindowBar = styled.div`
  height: 32px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.04);
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
`;

const TrafficDot = styled.span<{ $color: string }>`
  width: 9px;
  height: 9px;
  border-radius: 999px;
  background: ${({ $color }) => $color};
`;

const BarTitle = styled.span`
  margin-left: 10px;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.5);
`;

const PhoneBezel = styled.button`
  position: relative;
  padding: 12px;
  border-radius: 34px;
  border: 2px solid rgba(255, 255, 255, 0.14);
  background: linear-gradient(160deg, #27272e, #121216);
  box-shadow: var(--stage-shadow);
  cursor: zoom-in;
  max-width: 310px;

  img {
    width: 100%;
    max-height: 540px;
    object-fit: cover;
    object-position: top center;
    border-radius: 24px;
  }
`;

const ConsoleBezel = styled.button`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 780px;
  padding: 12px 34px;
  border-radius: 28px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: linear-gradient(145deg, #27272e, #141418);
  box-shadow: var(--stage-shadow);
  cursor: zoom-in;

  &::before,
  &::after {
    content: "";
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 10px;
    height: 10px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.18);
  }
  &::before {
    left: 12px;
  }
  &::after {
    right: 12px;
  }

  img {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    border-radius: 14px;
    display: block;
  }
`;

const ZoomBadge = styled.span`
  position: absolute;
  right: 14px;
  bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
  background: rgba(9, 9, 11, 0.75);
  color: #f4f4f5;
  backdrop-filter: blur(8px);
`;

const Caption = styled.p`
  margin: 0;
  font-size: 0.9rem;
  color: var(--ink-muted);
  text-align: center;
`;

const ThumbGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 0.75rem;
`;

const ThumbBtn = styled.button<{ $active: boolean }>`
  padding: 0;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid
    ${({ $active }) => ($active ? "var(--ink)" : "var(--hairline)")};
  background: var(--surface-elevated);
  aspect-ratio: 16 / 10;
  opacity: ${({ $active }) => ($active ? 1 : 0.65)};
  transition: opacity 0.18s ease, border-color 0.18s ease, transform 0.18s ease;

  &:hover {
    opacity: 1;
    transform: translateY(-1px);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }
`;

const Lightbox = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgba(9, 9, 11, 0.92);
  backdrop-filter: blur(10px);

  img {
    max-width: 94vw;
    max-height: 88vh;
    object-fit: contain;
    border-radius: 14px;
  }
`;

const CloseBtn = styled.button`
  position: fixed;
  top: 20px;
  right: 20px;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export function GalleryShowcase({ project }: { project: ProjectCase }) {
  const { theme } = useTheme();
  const allItems = project.gallery ?? [];
  const hasDesktop = allItems.some((item) => item.variant === "desktop");
  const hasMobile = allItems.some((item) => item.variant === "mobile");
  const [variant, setVariant] = useState<"desktop" | "mobile">("desktop");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const items =
    hasDesktop && hasMobile
      ? allItems.filter((item) => item.variant === variant)
      : allItems;
  const activeItem = items[selectedIndex] ?? items[0];

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setLightboxItem(null);
    }
    if (lightboxItem) {
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }
  }, [lightboxItem]);

  if (!activeItem) return null;

  return (
    <ShowcaseStage $accent={project.accent}>
      {project.logos && (
        <img
          src={theme === "dark" ? project.logos.light : project.logos.dark}
          alt={project.logos.alt}
          style={{ maxWidth: 280, height: "auto" }}
        />
      )}

      {hasDesktop && hasMobile && (
        <SegmentedRow role="tablist" aria-label="Alternar entre Desktop e Mobile">
          <SegmentBtn
            type="button"
            role="tab"
            aria-selected={variant === "desktop"}
            $active={variant === "desktop"}
            onClick={() => {
              setVariant("desktop");
              setSelectedIndex(0);
            }}
          >
            Desktop
          </SegmentBtn>
          <SegmentBtn
            type="button"
            role="tab"
            aria-selected={variant === "mobile"}
            $active={variant === "mobile"}
            onClick={() => {
              setVariant("mobile");
              setSelectedIndex(0);
            }}
          >
            Mobile
          </SegmentBtn>
        </SegmentedRow>
      )}

      {project.slug === "gamelabs" ? (
        <ConsoleBezel
          type="button"
          onClick={() => setLightboxItem(activeItem)}
          aria-label={`Ampliar preview: ${activeItem.alt}`}
        >
          <img src={activeItem.src} alt={activeItem.alt} />
          <ZoomBadge>
            <RiZoomInLine size={13} />
            Ampliar
          </ZoomBadge>
        </ConsoleBezel>
      ) : activeItem.variant === "mobile" ? (
        <PhoneBezel
          type="button"
          onClick={() => setLightboxItem(activeItem)}
          aria-label={`Ampliar imagem: ${activeItem.alt}`}
        >
          <img src={activeItem.src} alt={activeItem.alt} />
          <ZoomBadge>
            <RiZoomInLine size={13} />
            Ampliar
          </ZoomBadge>
        </PhoneBezel>
      ) : (
        <BrowserWindow
          type="button"
          onClick={() => setLightboxItem(activeItem)}
          aria-label={`Ampliar imagem: ${activeItem.alt}`}
        >
          <WindowBar>
            <TrafficDot $color="#ef4444" />
            <TrafficDot $color="#f59e0b" />
            <TrafficDot $color="#10b981" />
            <BarTitle>
              {project.slug === "vexto" ? "vexto.app" : "Screenshot Draw · GTK4"}
            </BarTitle>
          </WindowBar>
          <img src={activeItem.src} alt={activeItem.alt} />
          <ZoomBadge>
            <RiZoomInLine size={13} />
            Ampliar
          </ZoomBadge>
        </BrowserWindow>
      )}

      <Caption>{activeItem.caption}</Caption>

      {items.length > 1 && (
        <ThumbGrid>
          {items.map((item, idx) => (
            <ThumbBtn
              key={item.src}
              type="button"
              $active={idx === selectedIndex}
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Selecionar ${item.alt}`}
            >
              <img src={item.src} alt={item.alt} />
            </ThumbBtn>
          ))}
        </ThumbGrid>
      )}

      {lightboxItem && (
        <Lightbox
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.alt}
          onClick={() => setLightboxItem(null)}
        >
          <CloseBtn
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Fechar imagem ampliada"
          >
            <RiCloseLine size={22} />
          </CloseBtn>
          <img
            src={lightboxItem.src}
            alt={lightboxItem.alt}
            onClick={(event) => event.stopPropagation()}
          />
        </Lightbox>
      )}
    </ShowcaseStage>
  );
}
