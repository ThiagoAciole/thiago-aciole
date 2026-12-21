import styled from "styled-components";
import type { ProjectCase } from "../data/projects";
import { useTheme } from "../context/ThemeContext";

const Stage = styled.div<{ $bg?: string }>`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 8.5;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.15rem 1.15rem 0;
  background: ${({ $bg }) => $bg ?? "var(--surface-elevated)"};
  border-bottom: 1px solid var(--hairline);
`;

const BrowserFrame = styled.div`
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border-radius: 12px 12px 0 0;
  overflow: hidden;
  background: #0d0d10;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-bottom: 0;
  box-shadow: var(--stage-shadow);
  transform: translateY(4px);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
`;

const WindowBar = styled.div`
  height: 24px;
  padding: 0 10px;
  display: flex;
  align-items: center;
  gap: 5px;
  background: rgba(255, 255, 255, 0.04);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  flex-shrink: 0;
`;

const TrafficDot = styled.span<{ $color: string }>`
  width: 6.5px;
  height: 6.5px;
  border-radius: 999px;
  background: ${({ $color }) => $color};
`;

const UrlBar = styled.span`
  margin-left: 8px;
  font-family: var(--font-mono);
  font-size: 0.58rem;
  color: rgba(255, 255, 255, 0.48);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const BrowserImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
`;

const ConsoleStage = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
  background:
    radial-gradient(circle at 50% 45%, rgba(239, 68, 68, 0.2), transparent 65%),
    #121014;
  border-bottom: 1px solid var(--hairline);
`;

const ConsoleBezel = styled.div`
  position: relative;
  width: 92%;
  aspect-ratio: 16 / 9;
  border-radius: 16px;
  padding: 7px 18px;
  background: linear-gradient(145deg, #27272e, #15151a);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: var(--stage-shadow);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);

  &::before,
  &::after {
    content: "";
    position: absolute;
    width: 6px;
    height: 6px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.18);
  }
  &::before {
    left: 6px;
  }
  &::after {
    right: 6px;
  }
`;

const ConsoleScreen = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
`;

const UiStage = styled.div`
  width: 100%;
  height: 100%;
  padding: 1rem 1.1rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-radius: 12px 12px 0 0;
  background: #16161d;
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-bottom: 0;
  box-shadow: var(--stage-shadow);
  transform: translateY(4px);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
`;

const UiPill = styled.span<{ $solid?: boolean; $green?: boolean }>`
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 9px;
  border-radius: 999px;
  font-size: 0.62rem;
  font-weight: 600;
  background: ${({ $solid, $green }) =>
    $solid
      ? "#f4f4f5"
      : $green
        ? "rgba(16, 185, 129, 0.16)"
        : "rgba(255, 255, 255, 0.08)"};
  color: ${({ $solid, $green }) =>
    $solid ? "#111114" : $green ? "#34d399" : "#d4d4d8"};
  border: 1px solid
    ${({ $solid, $green }) =>
      $solid
        ? "transparent"
        : $green
          ? "rgba(16, 185, 129, 0.3)"
          : "rgba(255, 255, 255, 0.08)"};
`;

const TermStage = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 12px 12px 0 0;
  overflow: hidden;
  background: #0b0b0e;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-bottom: 0;
  box-shadow: var(--stage-shadow);
  transform: translateY(4px);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
`;

const TermBody = styled.div`
  padding: 0.85rem 0.95rem;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  line-height: 1.65;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
`;

const ApolStage = styled.div<{ $dark: boolean }>`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 1.5rem;
  background: ${({ $dark }) =>
    $dark
      ? "radial-gradient(circle at 50% 40%, rgba(253, 127, 164, 0.18), transparent 65%), #181718"
      : "radial-gradient(circle at 50% 40%, rgba(253, 127, 164, 0.22), transparent 65%), #f5f3f5"};
  border-bottom: 1px solid var(--hairline);
`;

const ApolMeta = styled.div<{ $dark: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  justify-content: center;

  span {
    font-family: var(--font-mono);
    font-size: 0.64rem;
    padding: 0.2rem 0.55rem;
    border-radius: 999px;
    background: ${({ $dark }) =>
      $dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"};
    border: 1px solid
      ${({ $dark }) => ($dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.09)")};
    color: ${({ $dark }) => ($dark ? "#e4e4e7" : "#27272a")};
  }
`;

export function ProjectCardPreview({ project }: { project: ProjectCase }) {
  const { theme } = useTheme();
  const { cardPreview, slug } = project;

  if (slug === "gamelabs" && cardPreview.src) {
    return (
      <ConsoleStage className="preview-stage">
        <ConsoleBezel className="preview-inner">
          <ConsoleScreen
            src={cardPreview.src}
            alt={cardPreview.alt ?? project.title}
            loading="lazy"
          />
        </ConsoleBezel>
      </ConsoleStage>
    );
  }

  if (cardPreview.type === "image" && cardPreview.src) {
    const tint =
      slug === "vexto"
        ? "radial-gradient(circle at 50% 0%, rgba(59, 130, 246, 0.22), transparent 68%), #13151d"
        : "radial-gradient(circle at 50% 0%, rgba(245, 158, 11, 0.18), transparent 68%), #161412";
    const barLabel =
      slug === "vexto" ? "vexto.app / pedidos" : "Screenshot Draw · GTK4";

    return (
      <Stage $bg={tint} className="preview-stage">
        <BrowserFrame className="preview-inner">
          <WindowBar>
            <TrafficDot $color="#ef4444" />
            <TrafficDot $color="#f59e0b" />
            <TrafficDot $color="#10b981" />
            <UrlBar>{barLabel}</UrlBar>
          </WindowBar>
          <BrowserImg
            src={cardPreview.src}
            alt={cardPreview.alt ?? project.title}
            loading="lazy"
          />
        </BrowserFrame>
      </Stage>
    );
  }

  if (cardPreview.type === "acioleui") {
    return (
      <Stage
        $bg="radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.24), transparent 68%), #13121a"
        className="preview-stage"
      >
        <UiStage className="preview-inner">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "#f4f4f5", fontWeight: 700, fontSize: "0.78rem" }}>
              AcioleUI
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.58rem",
                color: "#c4b5fd",
              }}
            >
              npm i acioleui
            </span>
          </div>

          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
            <UiPill $solid>Primário</UiPill>
            <UiPill>Secundário</UiPill>
            <UiPill $green>Publicado</UiPill>
            <UiPill>55+ comps</UiPill>
          </div>

          <svg
            viewBox="0 0 240 62"
            width="100%"
            height="62"
            role="img"
            aria-label="Prévia de gráfico de barras AcioleUI"
          >
            {[
              { x: 6, h: 24, active: false },
              { x: 38, h: 38, active: false },
              { x: 70, h: 30, active: false },
              { x: 102, h: 52, active: true },
              { x: 134, h: 36, active: false },
              { x: 166, h: 46, active: false },
              { x: 198, h: 34, active: false },
            ].map((bar) => (
              <rect
                key={bar.x}
                x={bar.x}
                y={58 - bar.h}
                width="22"
                height={bar.h}
                rx="5"
                fill={bar.active ? "#a78bfa" : "rgba(255,255,255,0.14)"}
              />
            ))}
          </svg>
        </UiStage>
      </Stage>
    );
  }

  if (cardPreview.type === "enxutoken") {
    return (
      <Stage
        $bg="radial-gradient(circle at 50% 0%, rgba(16, 185, 129, 0.2), transparent 68%), #101614"
        className="preview-stage"
      >
        <TermStage className="preview-inner">
          <WindowBar>
            <TrafficDot $color="#ef4444" />
            <TrafficDot $color="#f59e0b" />
            <TrafficDot $color="#10b981" />
            <UrlBar>enxutoken — terminal</UrlBar>
          </WindowBar>
          <TermBody>
            <div>
              <div style={{ color: "#71717a" }}>$ enxutoken run &quot;npm test&quot;</div>
              <div style={{ color: "#d4d4d8" }}>ℹ 420 linhas repetidas agrupadas</div>
              <div style={{ color: "#f87171" }}>✖ timeout /api/sync (preservado)</div>
              <div style={{ color: "#34d399" }}>
                → 48.2k → 1.9k chars · expand a3f91c
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "#71717a",
                fontSize: "0.58rem",
                paddingTop: "0.4rem",
                borderTop: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <span>93 testes</span>
              <span>zero deps</span>
              <span>fail-open</span>
            </div>
          </TermBody>
        </TermStage>
      </Stage>
    );
  }

  // apolos
  const isDark = theme === "dark";
  return (
    <ApolStage $dark={isDark} className="preview-stage">
      <img
        src={
          isDark
            ? "/projects/apolos/apolos-logo.svg"
            : "/projects/apolos/apolos-logo-light.svg"
        }
        alt="ApolOS"
        className="preview-inner"
        style={{
          maxWidth: "72%",
          height: "auto",
          transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
      <ApolMeta $dark={isDark}>
        <span>Linux 7.1.2</span>
        <span>RK3326</span>
        <span>Boot ~2s</span>
        <span>GPL-3.0</span>
      </ApolMeta>
    </ApolStage>
  );
}
