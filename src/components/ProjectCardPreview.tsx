import styled from "styled-components";
import { Badge, Flex, Text } from "@radix-ui/themes";
import type { ProjectCase } from "../data/projects";
import { useTheme } from "../context/ThemeContext";

const PreviewFrame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: var(--radius-3);
  overflow: hidden;
  background: var(--gray-2);
  border: 1px solid var(--gray-5);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PreviewImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  transition: transform 0.3s ease;
`;

const MiniSurface = styled.div`
  width: 100%;
  height: 100%;
  padding: 1rem 1.15rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: linear-gradient(180deg, var(--gray-2) 0%, var(--gray-3) 100%);
`;

const TerminalSurface = styled.div`
  width: 100%;
  height: 100%;
  padding: 0.9rem 1rem;
  background: #0d0d10;
  color: #e4e4e7;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  line-height: 1.5;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const TerminalBar = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`;

const Dot = styled.span<{ $color: string }>`
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: ${({ $color }) => $color};
`;

const MiniBtn = styled.span<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.28rem 0.6rem;
  border-radius: 6px;
  font-size: 0.68rem;
  font-weight: 600;
  background: ${({ $primary }) => ($primary ? "var(--gray-12)" : "var(--gray-4)")};
  color: ${({ $primary }) => ($primary ? "var(--gray-1)" : "var(--gray-12)")};
`;

export function ProjectCardPreview({ project }: { project: ProjectCase }) {
  const { theme } = useTheme();
  const { cardPreview } = project;

  if (cardPreview.type === "image" && cardPreview.src) {
    return (
      <PreviewFrame>
        <PreviewImg src={cardPreview.src} alt={cardPreview.alt ?? project.title} loading="lazy" />
      </PreviewFrame>
    );
  }

  if (cardPreview.type === "acioleui") {
    return (
      <PreviewFrame>
        <MiniSurface>
          <Flex justify="between" align="center">
            <Text size="1" weight="bold" style={{ color: "var(--gray-12)" }}>
              acioleui
            </Text>
            <Badge color="gray" variant="soft" size="1">
              55+ componentes
            </Badge>
          </Flex>

          <Flex gap="2" wrap="wrap" align="center">
            <MiniBtn $primary>Primário</MiniBtn>
            <MiniBtn>Secundário</MiniBtn>
            <Badge color="green" variant="soft" size="1">
              Online
            </Badge>
            <Badge color="gray" variant="outline" size="1">
              Tokens
            </Badge>
          </Flex>

          <svg
            viewBox="0 0 220 56"
            width="100%"
            height="56"
            role="img"
            aria-label="Prévia de gráfico de barras do AcioleUI"
          >
            {[
              { x: 6, h: 24, active: false },
              { x: 36, h: 36, active: false },
              { x: 66, h: 28, active: false },
              { x: 96, h: 48, active: true },
              { x: 126, h: 34, active: false },
              { x: 156, h: 42, active: false },
              { x: 186, h: 30, active: false },
            ].map((bar) => (
              <rect
                key={bar.x}
                x={bar.x}
                y={52 - bar.h}
                width="20"
                height={bar.h}
                rx="4"
                fill={bar.active ? "var(--gray-12)" : "var(--gray-6)"}
              />
            ))}
          </svg>
        </MiniSurface>
      </PreviewFrame>
    );
  }

  if (cardPreview.type === "enxutoken") {
    return (
      <PreviewFrame>
        <TerminalSurface>
          <TerminalBar>
            <Dot $color="#ef4444" />
            <Dot $color="#f59e0b" />
            <Dot $color="#10b981" />
            <span style={{ marginLeft: "6px", color: "#a1a1aa" }}>enxutoken run</span>
          </TerminalBar>

          <div style={{ display: "grid", gap: "2px" }}>
            <div style={{ color: "#71717a" }}>$ npm test | enxutoken reduce</div>
            <div style={{ color: "#d4d4d8" }}>ℹ 420 linhas repetidas agrupadas</div>
            <div style={{ color: "#f87171" }}>✖ error: timeout on /api/sync (preservado)</div>
            <div style={{ color: "#34d399" }}>
              [enxutoken] 48.200 → 1.940 chars · expand a3f91c
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", color: "#71717a", fontSize: "0.62rem" }}>
            <span>93 testes automatizados</span>
            <span>fail-open</span>
          </div>
        </TerminalSurface>
      </PreviewFrame>
    );
  }

  // apolos
  return (
    <PreviewFrame style={{ background: theme === "dark" ? "#181718" : "#f5f3f5" }}>
      <MiniSurface
        style={{
          background: theme === "dark" ? "#181718" : "#f5f3f5",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.85rem",
        }}
      >
        <img
          src={theme === "dark" ? "/projects/apolos/apolos-logo.svg" : "/projects/apolos/apolos-logo-light.svg"}
          alt="ApolOS"
          style={{ maxWidth: "74%", height: "auto" }}
        />
        <Flex gap="2" wrap="wrap" justify="center">
          <Badge color="gray" variant="soft" size="1">
            Linux 7.1.2
          </Badge>
          <Badge color="gray" variant="soft" size="1">
            RK3326
          </Badge>
          <Badge color="gray" variant="soft" size="1">
            Boot ~2s
          </Badge>
        </Flex>
      </MiniSurface>
    </PreviewFrame>
  );
}
