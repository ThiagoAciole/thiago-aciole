import styled from "styled-components";
import { Badge, Flex, Grid, Tabs, Text } from "@radix-ui/themes";

const Terminal = styled.pre`
  margin: 0;
  padding: 1rem 1.15rem;
  border-radius: var(--radius-3);
  background: #0d0d10;
  color: #e4e4e7;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  line-height: 1.55;
  overflow-x: auto;
  height: 100%;
`;

const PanelLabel = styled(Flex)`
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
`;

const SAMPLES = {
  shell: {
    beforeTitle: "Saída bruta do comando",
    beforeMeta: "exemplo ilustrativo",
    before: `$ npm test
✔ test 1 ok (12ms)
✔ test 2 ok (11ms)
... (380 linhas repetidas de progresso) ...
✖ error: timeout on /api/sync
    at SyncProcessor.run (src/sync.ts:84:11)
... (190 linhas de teardown) ...`,
    afterTitle: "Saída reduzida + recuperação",
    afterMeta: "fail-open",
    after: `$ enxutoken run "npm test"
✔ test 1 ok (12ms)
[... 380 linhas semelhantes agrupadas ...]
✖ error: timeout on /api/sync
    at SyncProcessor.run (src/sync.ts:84:11)
[... 190 linhas finais resumidas ...]

[enxutoken] original salvo · use: enxutoken expand a3f91c`,
  },
  json: {
    beforeTitle: "Payload formatado com vazios",
    beforeMeta: "pretty JSON",
    before: `{
  "id": "ord_912",
  "status": "open",
  "notes": null,
  "tags": [],
  "metadata": {},
  "total": 149.90
}`,
    afterTitle: "Minificado (pruneJson opcional)",
    afterMeta: "valores preservados",
    after: `{"id":"ord_912","status":"open","total":149.9}`,
  },
  hook: {
    beforeTitle: "Configuração em ~/.claude/settings.json",
    beforeMeta: "PostToolUse",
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
    afterMeta: "src/adapters/claude-code.mjs",
    after: `• Preserva o contrato oficial PostToolUse.
• Falha aberta: se não salvar o original,
  mantém a resposta intacta.
• Read (arquivos/imagens) preservado por padrão.
• Recuperação completa via:
  node bin/enxutoken.mjs expand <id>`,
  },
};

export function EnxuTokenShowcase() {
  return (
    <Tabs.Root defaultValue="shell">
      <Tabs.List justify="center" style={{ marginBottom: "1.25rem" }}>
        <Tabs.Trigger value="shell">Shell stdout</Tabs.Trigger>
        <Tabs.Trigger value="json">JSON</Tabs.Trigger>
        <Tabs.Trigger value="hook">Hook Claude Code</Tabs.Trigger>
      </Tabs.List>

      {(Object.keys(SAMPLES) as Array<keyof typeof SAMPLES>).map((key) => {
        const sample = SAMPLES[key];
        return (
          <Tabs.Content key={key} value={key}>
            <Grid columns={{ initial: "1", md: "2" }} gap="3">
              <Flex direction="column">
                <PanelLabel>
                  <Text size="2" weight="bold" style={{ color: "var(--gray-12)" }}>
                    {sample.beforeTitle}
                  </Text>
                  <Badge color="gray" variant="outline" size="1">
                    {sample.beforeMeta}
                  </Badge>
                </PanelLabel>
                <Terminal>{sample.before}</Terminal>
              </Flex>

              <Flex direction="column">
                <PanelLabel>
                  <Text size="2" weight="bold" style={{ color: "var(--gray-12)" }}>
                    {sample.afterTitle}
                  </Text>
                  <Badge color="green" variant="soft" size="1">
                    {sample.afterMeta}
                  </Badge>
                </PanelLabel>
                <Terminal>{sample.after}</Terminal>
              </Flex>
            </Grid>
          </Tabs.Content>
        );
      })}
    </Tabs.Root>
  );
}
