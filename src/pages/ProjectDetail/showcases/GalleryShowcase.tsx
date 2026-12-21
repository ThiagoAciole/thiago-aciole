import { useEffect, useState } from "react";
import styled from "styled-components";
import { Flex, IconButton, Tabs, Text } from "@radix-ui/themes";
import { RiCloseLine, RiZoomInLine } from "@remixicon/react";
import type { GalleryItem, ProjectCase } from "../../../data/projects";
import { useTheme } from "../../../context/ThemeContext";

const MainFrame = styled.button<{ $isMobile?: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: ${({ $isMobile }) => ($isMobile ? "1.25rem" : "0")};
  border: 1px solid var(--gray-6);
  border-radius: var(--radius-3);
  overflow: hidden;
  background: var(--gray-2);
  cursor: zoom-in;

  img {
    width: ${({ $isMobile }) => ($isMobile ? "auto" : "100%")};
    max-height: ${({ $isMobile }) => ($isMobile ? "520px" : "520px")};
    object-fit: contain;
    border-radius: ${({ $isMobile }) => ($isMobile ? "var(--radius-3)" : "0")};
    box-shadow: ${({ $isMobile }) =>
      $isMobile ? "0 18px 40px -16px rgba(0, 0, 0, 0.45)" : "none"};
  }
`;

const ZoomHint = styled.span`
  position: absolute;
  right: 0.75rem;
  bottom: 0.75rem;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.3rem 0.6rem;
  border-radius: 999px;
  font-size: 0.75rem;
  background: rgba(9, 9, 11, 0.72);
  color: #f4f4f5;
  backdrop-filter: blur(6px);
`;

const ThumbRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 0.6rem;
  width: 100%;
`;

const ThumbBtn = styled.button<{ $active: boolean }>`
  padding: 0;
  border-radius: var(--radius-2);
  overflow: hidden;
  border: 2px solid ${({ $active }) => ($active ? "var(--gray-12)" : "var(--gray-5)")};
  background: var(--gray-2);
  aspect-ratio: 16 / 10;
  opacity: ${({ $active }) => ($active ? 1 : 0.7)};
  transition: opacity 0.15s ease, border-color 0.15s ease;

  &:hover {
    opacity: 1;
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
  background: rgba(9, 9, 11, 0.9);
  backdrop-filter: blur(8px);

  img {
    max-width: 94vw;
    max-height: 88vh;
    object-fit: contain;
    border-radius: var(--radius-3);
  }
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
    <Flex direction="column" gap="3">
      {project.logos && (
        <Flex justify="center" mb="2">
          <img
            src={theme === "dark" ? project.logos.light : project.logos.dark}
            alt={project.logos.alt}
            style={{ maxWidth: 280, height: "auto" }}
          />
        </Flex>
      )}

      {hasDesktop && hasMobile && (
        <Tabs.Root
          value={variant}
          onValueChange={(value) => {
            setVariant(value as "desktop" | "mobile");
            setSelectedIndex(0);
          }}
        >
          <Tabs.List justify="center">
            <Tabs.Trigger value="desktop">Desktop</Tabs.Trigger>
            <Tabs.Trigger value="mobile">Mobile</Tabs.Trigger>
          </Tabs.List>
        </Tabs.Root>
      )}

      <MainFrame
        type="button"
        $isMobile={activeItem.variant === "mobile"}
        onClick={() => setLightboxItem(activeItem)}
        aria-label={`Ampliar imagem: ${activeItem.alt}`}
      >
        <img src={activeItem.src} alt={activeItem.alt} />
        <ZoomHint>
          <RiZoomInLine size={13} />
          Ampliar
        </ZoomHint>
      </MainFrame>

      <Text size="2" align="center" style={{ color: "var(--gray-11)" }}>
        {activeItem.caption}
      </Text>

      {items.length > 1 && (
        <ThumbRow>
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
        </ThumbRow>
      )}

      {lightboxItem && (
        <Lightbox
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.alt}
          onClick={() => setLightboxItem(null)}
        >
          <IconButton
            variant="soft"
            color="gray"
            size="3"
            onClick={() => setLightboxItem(null)}
            aria-label="Fechar imagem ampliada"
            style={{ position: "fixed", top: 20, right: 20 }}
          >
            <RiCloseLine size={20} />
          </IconButton>
          <img
            src={lightboxItem.src}
            alt={lightboxItem.alt}
            onClick={(event) => event.stopPropagation()}
          />
        </Lightbox>
      )}
    </Flex>
  );
}
