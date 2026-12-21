import styled from "styled-components";
import { Flex, Grid, Text } from "@radix-ui/themes";
import { useTheme } from "../../../context/ThemeContext";

const BrandBanner = styled.div<{ $dark: boolean }>`
  padding: 2.5rem 1.5rem;
  border-radius: var(--radius-3);
  border: 1px solid var(--gray-5);
  background: ${({ $dark }) => ($dark ? "#181718" : "#f5f3f5")};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
`;

const SpecCard = styled.div`
  padding: 1rem 1.15rem;
  border-radius: var(--radius-3);
  background: var(--gray-2);
  border: 1px solid var(--gray-5);
`;

const SPECS = [
  {
    title: "Painel MIPI-DSI 1024×768",
    detail:
      "Patch em dw-mipi-dsi (DSI_LPCLK_CTRL) eliminou tela preta após saída de ports SDL2/PortMaster; overlay dedicado com 169 comandos V22.",
  },
  {
    title: "Kernel Linux 7.1.2",
    detail:
      "4 patches específicos cobrindo inicialização de vídeo, sequência de sleep/display-on, serialização MMC e detecção de carregador DC no RK817.",
  },
  {
    title: "Dual-SD (TF1 + TF2)",
    detail:
      "Serialização de mmc_rescan para vccio_sd compartilhado e bind-mounts LIFO em tmpfs para jogos e PortMaster no segundo cartão exFAT.",
  },
  {
    title: "Multilib armhf + OpenGL 3.1",
    detail:
      "Camada Debian 12 (bookworm) 32-bit com Mesa Panfrost, GLVND e SDL 2.32.10 cross-compilado para rodar ports 32 e 64 bits.",
  },
];

export function ApolOSShowcase() {
  const { theme } = useTheme();

  return (
    <Flex direction="column" gap="4">
      <BrandBanner $dark={theme === "dark"}>
        <img
          src={
            theme === "dark"
              ? "/projects/apolos/apolos-logo.svg"
              : "/projects/apolos/apolos-logo-light.svg"
          }
          alt="ApolOS"
          style={{ maxWidth: 420, width: "100%", height: "auto" }}
        />
        <Text
          size="2"
          align="center"
          style={{ color: theme === "dark" ? "#d4d4d8" : "#52525b" }}
        >
          Baseado em ZyperOS v1.1.2-rc.3 · R36H Pro Max (HL-R45H-V22 / RK3326)
        </Text>
      </BrandBanner>

      <Grid columns={{ initial: "1", sm: "2" }} gap="3">
        {SPECS.map((spec) => (
          <SpecCard key={spec.title}>
            <Text as="div" size="3" weight="bold" mb="1" style={{ color: "var(--gray-12)" }}>
              {spec.title}
            </Text>
            <Text as="div" size="2" style={{ color: "var(--gray-11)", lineHeight: 1.55 }}>
              {spec.detail}
            </Text>
          </SpecCard>
        ))}
      </Grid>
    </Flex>
  );
}
