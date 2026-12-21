import styled from "styled-components";
import { useTheme } from "../../../context/ThemeContext";

const BrandBanner = styled.div<{ $dark: boolean }>`
  padding: 3rem 1.75rem;
  border-radius: 24px;
  border: 1px solid var(--hairline);
  background: ${({ $dark }) =>
    $dark
      ? "radial-gradient(60% 70% at 50% 35%, rgba(253, 127, 164, 0.18), transparent 70%), #181718"
      : "radial-gradient(60% 70% at 50% 35%, rgba(253, 127, 164, 0.22), transparent 70%), #f5f3f5"};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
  box-shadow: var(--card-shadow);
`;

const SpecGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-top: 1.25rem;

  @media (min-width: 680px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const SpecCard = styled.div`
  padding: 1.35rem 1.45rem;
  border-radius: 18px;
  background: var(--surface);
  border: 1px solid var(--hairline);

  h4 {
    margin: 0 0 0.45rem;
    font-size: 1rem;
    font-weight: 700;
    color: var(--ink);
  }

  p {
    margin: 0;
    font-size: 0.88rem;
    line-height: 1.58;
    color: var(--ink-muted);
  }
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
      "4 patches cobrindo inicialização de vídeo, sequência sleep/display-on, serialização MMC e detecção de carregador DC no RK817.",
  },
  {
    title: "Dual-SD (TF1 + TF2)",
    detail:
      "Serialização de mmc_rescan para vccio_sd compartilhado e bind-mounts LIFO em tmpfs para jogos e PortMaster no segundo cartão exFAT.",
  },
  {
    title: "Multilib armhf + OpenGL 3.1",
    detail:
      "Camada Debian 12 (bookworm) 32-bit com Mesa Panfrost, GLVND e SDL 2.32.10 cross-compilado para ports 32 e 64 bits.",
  },
];

export function ApolOSShowcase() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div>
      <BrandBanner $dark={isDark}>
        <img
          src={
            isDark
              ? "/projects/apolos/apolos-logo.svg"
              : "/projects/apolos/apolos-logo-light.svg"
          }
          alt="ApolOS"
          style={{ maxWidth: 420, width: "100%", height: "auto" }}
        />
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
            color: isDark ? "#d4d4d8" : "#52525b",
            textAlign: "center",
          }}
        >
          ZyperOS v1.1.2-rc.3 base · R36H Pro Max (HL-R45H-V22 / RK3326)
        </span>
      </BrandBanner>

      <SpecGrid>
        {SPECS.map((spec) => (
          <SpecCard key={spec.title}>
            <h4>{spec.title}</h4>
            <p>{spec.detail}</p>
          </SpecCard>
        ))}
      </SpecGrid>
    </div>
  );
}
