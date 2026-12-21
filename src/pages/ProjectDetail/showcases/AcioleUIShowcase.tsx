import { useState } from "react";
import styled from "styled-components";
import { RiCheckLine, RiExternalLinkLine, RiFileCopyLine } from "@remixicon/react";

const Stage = styled.div`
  padding: 1.75rem;
  border-radius: 24px;
  background:
    radial-gradient(60% 70% at 50% 0%, rgba(139, 92, 246, 0.18), transparent 70%),
    var(--surface);
  border: 1px solid var(--hairline);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  box-shadow: var(--card-shadow);

  @media (min-width: 768px) {
    padding: 2.25rem;
  }
`;

const TabRow = styled.div`
  display: inline-flex;
  align-self: center;
  padding: 4px;
  border-radius: 999px;
  background: var(--surface-elevated);
  border: 1px solid var(--hairline);
  gap: 4px;
  flex-wrap: wrap;
  justify-content: center;
`;

const TabBtn = styled.button<{ $active: boolean }>`
  height: 34px;
  padding: 0 1.05rem;
  border-radius: 999px;
  border: 0;
  font-size: 0.84rem;
  font-weight: 600;
  background: ${({ $active }) => ($active ? "var(--pill-primary-bg)" : "transparent")};
  color: ${({ $active }) => ($active ? "var(--pill-primary-text)" : "var(--ink-muted)")};
  transition: all 0.18s ease;
`;

const PreviewBox = styled.div`
  padding: 1.5rem;
  border-radius: 16px;
  background: var(--canvas);
  border: 1px solid var(--hairline);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const DemoBtn = styled.button<{ $variant: "primary" | "soft" | "outline" | "ghost" }>`
  height: 40px;
  padding: 0 1.1rem;
  border-radius: 10px;
  font-size: 0.85rem;
  font-weight: 600;
  border: 1px solid
    ${({ $variant }) =>
      $variant === "outline" ? "var(--hairline-strong)" : "transparent"};
  background: ${({ $variant }) =>
    $variant === "primary"
      ? "#8b5cf6"
      : $variant === "soft"
        ? "rgba(139, 92, 246, 0.14)"
        : "transparent"};
  color: ${({ $variant }) =>
    $variant === "primary"
      ? "#ffffff"
      : $variant === "soft"
        ? "#c4b5fd"
        : "var(--ink)"};
`;

const DemoBadge = styled.span<{ $tone: "green" | "amber" | "violet" | "neutral" }>`
  display: inline-flex;
  align-items: center;
  padding: 0.28rem 0.7rem;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 600;
  background: ${({ $tone }) =>
    $tone === "green"
      ? "rgba(16, 185, 129, 0.14)"
      : $tone === "amber"
        ? "rgba(245, 158, 11, 0.14)"
        : $tone === "violet"
          ? "rgba(139, 92, 246, 0.14)"
          : "var(--surface-elevated)"};
  color: ${({ $tone }) =>
    $tone === "green"
      ? "#34d399"
      : $tone === "amber"
        ? "#fbbf24"
        : $tone === "violet"
          ? "#c4b5fd"
          : "var(--ink-muted)"};
  border: 1px solid var(--hairline);
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;

  @media (min-width: 680px) {
    grid-template-columns: repeat(3, 1fr);
    align-items: center;
  }
`;

const CodeBlock = styled.pre`
  margin: 0;
  padding: 1.25rem;
  border-radius: 14px;
  background: #0d0d10;
  color: #e4e4e7;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  line-height: 1.65;
  overflow-x: auto;
  border: 1px solid rgba(255, 255, 255, 0.08);
`;

const INSTALL_CODE = `npm install acioleui

import 'acioleui/styles';
import { ThemeProvider, Button, BarChart } from 'acioleui';
import { Icon } from 'acioleui/icons';

export function Example() {
  return (
    <ThemeProvider>
      <Button variant="primary">Salvar alterações</Button>
      <BarChart data={[{ label: 'Seg', value: 24 }, { label: 'Ter', value: 48 }]} />
    </ThemeProvider>
  );
}`;

const BARS = [
  { label: "Seg", value: 24 },
  { label: "Ter", value: 48 },
  { label: "Qua", value: 36 },
  { label: "Qui", value: 64 },
  { label: "Sex", value: 52 },
];

export function AcioleUIShowcase({ liveUrl }: { liveUrl?: string }) {
  const [tab, setTab] = useState<"components" | "charts" | "api">("components");
  const [clicks, setClicks] = useState(0);
  const [copied, setCopied] = useState(false);

  async function copyInstall() {
    try {
      await navigator.clipboard.writeText("npm install acioleui");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <Stage>
      <TabRow role="tablist">
        <TabBtn
          type="button"
          role="tab"
          aria-selected={tab === "components"}
          $active={tab === "components"}
          onClick={() => setTab("components")}
        >
          Componentes
        </TabBtn>
        <TabBtn
          type="button"
          role="tab"
          aria-selected={tab === "charts"}
          $active={tab === "charts"}
          onClick={() => setTab("charts")}
        >
          Charts SVG
        </TabBtn>
        <TabBtn
          type="button"
          role="tab"
          aria-selected={tab === "api"}
          $active={tab === "api"}
          onClick={() => setTab("api")}
        >
          Instalação & API
        </TabBtn>
      </TabRow>

      {tab === "components" && (
        <PreviewBox>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
            <strong style={{ color: "var(--ink)", fontSize: "0.95rem" }}>
              Tokens semânticos e estados interativos
            </strong>
            <DemoBadge $tone="violet">ThemeProvider · Light / Dark</DemoBadge>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
            <DemoBtn type="button" $variant="primary" onClick={() => setClicks((c) => c + 1)}>
              Ação primária{clicks > 0 ? ` (${clicks})` : ""}
            </DemoBtn>
            <DemoBtn type="button" $variant="soft">Secundário</DemoBtn>
            <DemoBtn type="button" $variant="outline">Outline</DemoBtn>
            <DemoBtn type="button" $variant="ghost">Ghost</DemoBtn>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            <DemoBadge $tone="green">Aprovado</DemoBadge>
            <DemoBadge $tone="amber">Em revisão</DemoBadge>
            <DemoBadge $tone="neutral">Shell responsivo</DemoBadge>
            <DemoBadge $tone="neutral">FormField</DemoBadge>
            <DemoBadge $tone="neutral">Table & Pagination</DemoBadge>
            <DemoBadge $tone="neutral">Drawer & Modal</DemoBadge>
          </div>

          {liveUrl && (
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  fontSize: "0.86rem",
                  fontWeight: 600,
                  color: "#c4b5fd",
                }}
              >
                Abrir catálogo publicado no Netlify
                <RiExternalLinkLine size={15} />
              </a>
            </div>
          )}
        </PreviewBox>
      )}

      {tab === "charts" && (
        <PreviewBox>
          <ChartsGrid>
            <div>
              <div style={{ fontSize: "0.78rem", color: "var(--ink-subtle)", marginBottom: "0.5rem", fontWeight: 600 }}>
                BarChart (zero deps)
              </div>
              <svg viewBox="0 0 180 96" width="100%" height="96" role="img" aria-label="BarChart SVG">
                {BARS.map((bar, i) => (
                  <g key={bar.label}>
                    <rect
                      x={10 + i * 33}
                      y={76 - bar.value}
                      width="22"
                      height={bar.value}
                      rx="5"
                      fill={i === 3 ? "#8b5cf6" : "var(--hairline-strong)"}
                    />
                    <text
                      x={21 + i * 33}
                      y="91"
                      textAnchor="middle"
                      fontSize="10"
                      fill="var(--ink-subtle)"
                    >
                      {bar.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div>
              <div style={{ fontSize: "0.78rem", color: "var(--ink-subtle)", marginBottom: "0.5rem", fontWeight: 600 }}>
                Sparkline (area)
              </div>
              <svg viewBox="0 0 180 96" width="100%" height="96" role="img" aria-label="Sparkline SVG">
                <path
                  d="M10 68 L44 52 L78 58 L112 32 L146 38 L170 18 L170 80 L10 80 Z"
                  fill="rgba(139, 92, 246, 0.16)"
                />
                <path
                  d="M10 68 L44 52 L78 58 L112 32 L146 38 L170 18"
                  fill="none"
                  stroke="#a78bfa"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="170" cy="18" r="4.5" fill="#c4b5fd" />
              </svg>
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ fontSize: "0.78rem", color: "var(--ink-subtle)", marginBottom: "0.5rem", fontWeight: 600 }}>
                RadialProgress
              </div>
              <svg viewBox="0 0 92 92" width="90" height="90" role="img" aria-label="RadialProgress SVG">
                <circle cx="46" cy="46" r="35" fill="none" stroke="var(--hairline-strong)" strokeWidth="8" />
                <circle
                  cx="46"
                  cy="46"
                  r="35"
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="219.9"
                  strokeDashoffset="61.5"
                  transform="rotate(-90 46 46)"
                />
                <text x="46" y="51" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--ink)">
                  72%
                </text>
              </svg>
            </div>
          </ChartsGrid>
        </PreviewBox>
      )}

      {tab === "api" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
            <span style={{ fontSize: "0.86rem", color: "var(--ink-muted)" }}>
              Exemplo real de consumo:
            </span>
            <button
              type="button"
              onClick={copyInstall}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.35rem",
                padding: "0.4rem 0.85rem",
                borderRadius: "999px",
                border: "1px solid var(--hairline-strong)",
                background: "var(--surface-elevated)",
                color: "var(--ink)",
                fontSize: "0.78rem",
                fontWeight: 600,
              }}
            >
              {copied ? <RiCheckLine size={14} /> : <RiFileCopyLine size={14} />}
              {copied ? "Copiado!" : "Copiar install"}
            </button>
          </div>
          <CodeBlock>
            <code>{INSTALL_CODE}</code>
          </CodeBlock>
        </div>
      )}
    </Stage>
  );
}
