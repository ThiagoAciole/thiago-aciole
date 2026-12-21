import { useState } from "react";
import styled from "styled-components";
import { Badge, Button, Flex, Grid, Tabs, Text } from "@radix-ui/themes";
import { RiCheckLine, RiExternalLinkLine, RiFileCopyLine } from "@remixicon/react";

const Surface = styled.div`
  padding: 1.5rem;
  border-radius: var(--radius-3);
  background: var(--gray-2);
  border: 1px solid var(--gray-5);
`;

const CodeBlock = styled.pre`
  margin: 0;
  padding: 1.15rem 1.25rem;
  border-radius: var(--radius-3);
  background: #0d0d10;
  color: #e4e4e7;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  line-height: 1.6;
  overflow-x: auto;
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
  { label: "Qui", value: 62 },
  { label: "Sex", value: 52 },
];

export function AcioleUIShowcase({ liveUrl }: { liveUrl?: string }) {
  const [copied, setCopied] = useState(false);

  async function copyInstall() {
    try {
      await navigator.clipboard.writeText("npm install acioleui");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  }

  return (
    <Tabs.Root defaultValue="components">
      <Tabs.List justify="center" style={{ marginBottom: "1.25rem" }}>
        <Tabs.Trigger value="components">Componentes</Tabs.Trigger>
        <Tabs.Trigger value="charts">Charts SVG</Tabs.Trigger>
        <Tabs.Trigger value="api">Instalação & API</Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content value="components">
        <Surface>
          <Flex direction="column" gap="4">
            <Flex justify="between" align="center" wrap="wrap" gap="2">
              <Text size="2" weight="bold" style={{ color: "var(--gray-12)" }}>
                Tokens semânticos e estados consistentes
              </Text>
              <Badge color="gray" variant="soft">
                Light / Dark nativo
              </Badge>
            </Flex>

            <Flex gap="2" wrap="wrap" align="center">
              <Button variant="solid" highContrast size="2">
                Ação Primária
              </Button>
              <Button variant="soft" color="gray" size="2">
                Secundário
              </Button>
              <Button variant="outline" color="gray" size="2">
                Outline
              </Button>
              <Button variant="ghost" color="gray" size="2">
                Ghost
              </Button>
            </Flex>

            <Flex gap="2" wrap="wrap" align="center">
              <Badge color="green" variant="soft">
                Aprovado
              </Badge>
              <Badge color="amber" variant="soft">
                Em revisão
              </Badge>
              <Badge color="gray" variant="outline">
                Shell responsivo
              </Badge>
              <Badge color="gray" variant="outline">
                FormField
              </Badge>
              <Badge color="gray" variant="outline">
                Table & Pagination
              </Badge>
            </Flex>

            {liveUrl && (
              <Flex justify="end">
                <Button variant="soft" color="gray" size="2" asChild>
                  <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                    Abrir catálogo completo
                    <RiExternalLinkLine size={14} />
                  </a>
                </Button>
              </Flex>
            )}
          </Flex>
        </Surface>
      </Tabs.Content>

      <Tabs.Content value="charts">
        <Surface>
          <Grid columns={{ initial: "1", sm: "3" }} gap="4" align="center">
            <div>
              <Text size="1" weight="bold" style={{ color: "var(--gray-11)" }}>
                BarChart
              </Text>
              <svg viewBox="0 0 180 90" width="100%" height="90" role="img" aria-label="BarChart SVG">
                {BARS.map((bar, i) => {
                  const h = bar.value;
                  return (
                    <g key={bar.label}>
                      <rect
                        x={10 + i * 33}
                        y={70 - h}
                        width="22"
                        height={h}
                        rx="4"
                        fill={i === 3 ? "var(--gray-12)" : "var(--gray-6)"}
                      />
                      <text
                        x={21 + i * 33}
                        y="84"
                        textAnchor="middle"
                        fontSize="10"
                        fill="var(--gray-11)"
                      >
                        {bar.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div>
              <Text size="1" weight="bold" style={{ color: "var(--gray-11)" }}>
                Sparkline
              </Text>
              <svg viewBox="0 0 180 90" width="100%" height="90" role="img" aria-label="Sparkline SVG">
                <path
                  d="M10 64 L44 50 L78 56 L112 32 L146 38 L170 20 L170 74 L10 74 Z"
                  fill="var(--gray-4)"
                />
                <path
                  d="M10 64 L44 50 L78 56 L112 32 L146 38 L170 20"
                  fill="none"
                  stroke="var(--gray-12)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="170" cy="20" r="4" fill="var(--gray-12)" />
              </svg>
            </div>

            <Flex direction="column" align="center" gap="1">
              <Text size="1" weight="bold" style={{ color: "var(--gray-11)" }}>
                RadialProgress
              </Text>
              <svg viewBox="0 0 90 90" width="84" height="84" role="img" aria-label="RadialProgress SVG">
                <circle
                  cx="45"
                  cy="45"
                  r="34"
                  fill="none"
                  stroke="var(--gray-5)"
                  strokeWidth="8"
                />
                <circle
                  cx="45"
                  cy="45"
                  r="34"
                  fill="none"
                  stroke="var(--gray-12)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="213.6"
                  strokeDashoffset="59.8"
                  transform="rotate(-90 45 45)"
                />
                <text
                  x="45"
                  y="49"
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="700"
                  fill="var(--gray-12)"
                >
                  72%
                </text>
              </svg>
            </Flex>
          </Grid>
        </Surface>
      </Tabs.Content>

      <Tabs.Content value="api">
        <Flex direction="column" gap="2">
          <Flex justify="between" align="center">
            <Text size="2" style={{ color: "var(--gray-11)" }}>
              Exemplo real de consumo da biblioteca:
            </Text>
            <Button variant="soft" color="gray" size="1" onClick={copyInstall}>
              {copied ? <RiCheckLine size={14} /> : <RiFileCopyLine size={14} />}
              {copied ? "Copiado" : "Copiar install"}
            </Button>
          </Flex>
          <CodeBlock>
            <code>{INSTALL_CODE}</code>
          </CodeBlock>
        </Flex>
      </Tabs.Content>
    </Tabs.Root>
  );
}
