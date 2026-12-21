import { useState } from "react";
import styled from "styled-components";

const Stage = styled.div`
  padding: 1.75rem;
  border-radius: 24px;
  background:
    radial-gradient(60% 70% at 50% 0%, rgba(16, 185, 129, 0.16), transparent 70%),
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

const DiffGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;

  @media (min-width: 780px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const TermWindow = styled.div`
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #0b0b0e;
  display: flex;
  flex-direction: column;
`;

const TermBar = styled.div`
  height: 34px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.04);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
`;

const Dots = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  span {
    width: 8px;
    height: 8px;
    border-radius: 999px;
  }
`;

const Pre = styled.pre`
  margin: 0;
  padding: 1.05rem 1.15rem;
  color: #e4e4e7;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  line-height: 1.6;
  overflow-x: auto;
`;

const SAMPLES = {
  shell: {
    beforeTitle: "Saída bruta",
    beforeTag: "verbose",
    before: `$ npm test
✔ test 1 ok (12ms)
✔ test 2 ok (11ms)
... (380 linhas repetidas de progresso) ...
✖ error: timeout on /api/sync
    at SyncProcessor.run (src/sync.ts:84:11)
... (190 linhas de teardown) ...`,
    afterTitle: "Saída com EnxuToken",
    afterTag: "fail-open",
    after: `$ enxutoken run "npm test"
✔ test 1 ok (12ms)
[... 380 linhas semelhantes agrupadas ...]
✖ error: timeout on /api/sync
    at SyncProcessor.run (src/sync.ts:84:11)
[... 190 linhas finais resumidas ...]

[enxutoken] original salvo · use: enxutoken expand a3f91c`,
  },
  json: {
    beforeTitle: "Payload formatado",
    beforeTag: "pretty JSON",
    before: `{
  "id": "ord_912",
  "status": "open",
  "notes": null,
  "tags": [],
  "metadata": {},
  "total": 149.90
}`,
    afterTitle: "Minificado (pruneJson opcional)",
    afterTag: "valores intactos",
    after: `{"id":"ord_912","status":"open","total":149.9}`,
  },
  hook: {
    beforeTitle: "~/.claude/settings.json",
    beforeTag: "PostToolUse",
    before: `{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Bash|mcp__.*",
        "hooks": [
          {
            "type": "command",
            "command": "node .../bin/enxutoken.mjs hook --harness claude-code",
            "timeout": 30
          }
        ]
      }
    ]
  }
}`,
    afterTitle: "Garantias do adaptador",
    afterTag: "src/adapters/claude-code.mjs",
    after: `• Preserva o contrato oficial PostToolUse.
• Falha aberta: sem salvar original,
  mantém a resposta intacta.
• Read (arquivos/imagens) preservado por padrão.
• Recuperação integral via:
  node bin/enxutoken.mjs expand <id>`,
  },
};

export function EnxuTokenShowcase() {
  const [tab, setTab] = useState<keyof typeof SAMPLES>("shell");
  const sample = SAMPLES[tab];

  return (
    <Stage>
      <TabRow role="tablist">
        <TabBtn type="button" role="tab" aria-selected={tab === "shell"} $active={tab === "shell"} onClick={() => setTab("shell")}>
          Shell stdout
        </TabBtn>
        <TabBtn type="button" role="tab" aria-selected={tab === "json"} $active={tab === "json"} onClick={() => setTab("json")}>
          JSON
        </TabBtn>
        <TabBtn type="button" role="tab" aria-selected={tab === "hook"} $active={tab === "hook"} onClick={() => setTab("hook")}>
          Hook Claude Code
        </TabBtn>
      </TabRow>

      <DiffGrid>
        <TermWindow>
          <TermBar>
            <Dots>
              <span style={{ background: "#ef4444" }} />
              <span style={{ background: "#f59e0b" }} />
              <span style={{ background: "#10b981" }} />
            </Dots>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#a1a1aa" }}>
              {sample.beforeTitle} · {sample.beforeTag}
            </span>
          </TermBar>
          <Pre>{sample.before}</Pre>
        </TermWindow>

        <TermWindow style={{ borderColor: "rgba(16, 185, 129, 0.3)" }}>
          <TermBar>
            <Dots>
              <span style={{ background: "#ef4444" }} />
              <span style={{ background: "#f59e0b" }} />
              <span style={{ background: "#10b981" }} />
            </Dots>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#34d399" }}>
              {sample.afterTitle} · {sample.afterTag}
            </span>
          </TermBar>
          <Pre>{sample.after}</Pre>
        </TermWindow>
      </DiffGrid>
    </Stage>
  );
}
