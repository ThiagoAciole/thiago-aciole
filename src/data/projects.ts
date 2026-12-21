export type ProjectCategory =
  | "Frontend & UI"
  | "Full-Stack"
  | "Mobile / Kotlin"
  | "IA & Sistemas";

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  variant: "desktop" | "mobile";
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectCase {
  slug: string;
  title: string;
  tagline: string;
  shortPitch: string;
  category: ProjectCategory;
  accent: string;
  accentSoft: string;
  year: string;
  role: string;
  connectionToExperience: string;
  cardPreview: {
    type: "image" | "acioleui" | "enxutoken" | "apolos";
    src?: string;
    alt?: string;
  };
  showcaseType: "gallery" | "acioleui" | "enxutoken" | "apolos";
  gallery?: GalleryItem[];
  logos?: {
    dark: string;
    light: string;
    alt: string;
  };
  repoUrl: string;
  liveUrl?: string;
  stack: string[];
  metrics: ProjectMetric[];
  challenge: string;
  solution: string;
  architecture: string[];
  highlights: ProjectHighlight[];
}

export const PROJECT_FILTERS: Array<"Todos" | ProjectCategory> = [
  "Todos",
  "Frontend & UI",
  "Full-Stack",
  "Mobile / Kotlin",
  "IA & Sistemas",
];

export const PROJECTS: ProjectCase[] = [
  {
    slug: "vexto",
    title: "Vexto",
    tagline: "Sistema de gestão comercial com dashboard web, API REST e sync.",
    shortPitch:
      "Fluxo completo de pedidos, produtos, estoque, clientes e relatórios — refletindo na prática minha experiência com backoffice e varejo no iFood.",
    category: "Full-Stack",
    accent: "#3b82f6",
    accentSoft: "rgba(59, 130, 246, 0.14)",
    year: "2026",
    role: "Arquitetura Full-Stack & UI/UX",
    connectionToExperience:
      "Traduz diretamente o que aprendi no iFood em Portal do Parceiro, Extranet de Catálogo e operações de varejo: formulários densos, estados claros, filtros por data, relatórios e contratos sólidos entre frontend e API.",
    cardPreview: {
      type: "image",
      src: "/projects/vexto/pedidos-desktop.png",
      alt: "Tela de pedidos do Vexto com dados reais",
    },
    showcaseType: "gallery",
    gallery: [
      {
        src: "/projects/vexto/pedidos-desktop.png",
        alt: "Dashboard de pedidos no desktop",
        caption: "Pedidos com status, filtros e resumo operacional.",
        variant: "desktop",
      },
      {
        src: "/projects/vexto/produtos-desktop.png",
        alt: "Listagem de produtos no desktop",
        caption: "Catálogo de produtos com controle de estoque e busca rápida.",
        variant: "desktop",
      },
      {
        src: "/projects/vexto/novo-pedido-desktop.png",
        alt: "Fluxo de criação de pedido no desktop",
        caption: "Criação de novo pedido com seleção de itens e cálculo imediato.",
        variant: "desktop",
      },
      {
        src: "/projects/vexto/pedidos-mobile.png",
        alt: "Tela de pedidos no mobile",
        caption: "Versão mobile de acompanhamento de pedidos.",
        variant: "mobile",
      },
      {
        src: "/projects/vexto/estoque-mobile.png",
        alt: "Controle de estoque no mobile",
        caption: "Consulta e atualização de estoque adaptada para toque.",
        variant: "mobile",
      },
      {
        src: "/projects/vexto/relatorios-mobile.png",
        alt: "Relatórios no mobile",
        caption: "Visualização compacta de indicadores e relatórios.",
        variant: "mobile",
      },
    ],
    repoUrl: "https://github.com/ThiagoAciole/vexto",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Radix UI",
      "styled-components",
      "Axios",
      "jsPDF",
      "OpenAPI",
    ],
    metrics: [
      { label: "Módulos API", value: "8 domínios" },
      { label: "Contratos", value: "shared/ TS" },
      { label: "Plataformas", value: "Desktop + Mobile" },
      { label: "Exportação", value: "PDF nativo" },
    ],
    challenge:
      "Operações pequenas de comércio precisam de velocidade no balcão sem perder rastreabilidade de estoque, clientes e fechamento de pedidos — muitas vezes sofrendo com planilhas ou ERPs lentos e confusos.",
    solution:
      "Projetei um monorepo dividido em frontend React 19, backend modular com API REST documentada em OpenAPI e uma pasta shared/ garantindo contratos TypeScript únicos entre cliente e servidor, além de sincronização, auditoria e paginação padronizada.",
    architecture: [
      "frontend/ — React 19, TypeScript, Vite, React Router 7, Radix UI, styled-components e geração de relatórios em PDF (jsPDF).",
      "backend/ — Módulos isolados para auth, customers, inventory, products, properties, reports, sales e sync, com migrations e transações.",
      "shared/ — Contratos TypeScript compartilhados para evitar drift entre payload da API e tipos da interface.",
    ],
    highlights: [
      {
        title: "Experiência de backoffice real",
        description:
          "Estados vazios guiados, filtros por período, criação ágil de pedidos e organização visual inspirada em ferramentas de operação diária.",
      },
      {
        title: "Backend modular e auditável",
        description:
          "Plugins de autenticação, banco com migrations/transações, paginação consistente e camada de auditoria (audit.ts).",
      },
      {
        title: "Sincronização e tolerância a falhas",
        description:
          "Módulo dedicado de sync com processador separado para manter registros consistentes em cenários de uso intenso.",
      },
      {
        title: "Padrão de código escalável",
        description:
          "Separação nítida de responsabilidades facilita onboarding, testes automatizados e evolução independente das telas.",
      },
    ],
  },
  {
    slug: "acioleui",
    title: "AcioleUI",
    tagline: "Design System e biblioteca React com 55+ componentes e charts SVG.",
    shortPitch:
      "Biblioteca publicável via npm com tema claro/escuro, Shell responsivo, ícones próprios e gráficos em SVG sem dependências externas.",
    category: "Frontend & UI",
    accent: "#8b5cf6",
    accentSoft: "rgba(139, 92, 246, 0.14)",
    year: "2026",
    role: "Product Design, Arquitetura UI & Publicação",
    connectionToExperience:
      "Une minhas duas fases no iFood (Product Design + Frontend Engineer): transformar decisões de interface e tokens em componentes React consistentes, reusáveis e bem documentados.",
    cardPreview: {
      type: "acioleui",
    },
    showcaseType: "acioleui",
    repoUrl: "https://github.com/ThiagoAciole/acioleui",
    liveUrl: "https://acioleui.netlify.app/",
    stack: [
      "React",
      "TypeScript",
      "Design Systems",
      "Monorepo",
      "CSS Tokens",
      "SVG Charts",
      "ESLint / Prettier",
      "CI",
    ],
    metrics: [
      { label: "Componentes", value: "55+ prontos" },
      { label: "Charts SVG", value: "Zero deps" },
      { label: "Entry points", value: "2 públicos" },
      { label: "Demo ao vivo", value: "Netlify" },
    ],
    challenge:
      "Em múltiplos projetos pessoais e painéis internos, repetir botões, modais, tabelas, sidebars e gráficos gera inconsistência visual, retrabalho e acoplamento desnecessário a bibliotecas pesadas.",
    solution:
      "Criei um Design System em monorepo com tokens semânticos de tema, `ThemeProvider`, `Shell` adaptativo (sidebar colapsável no desktop e Drawer no mobile), registro de ícones em `acioleui/icons` e uma família própria de charts SVG leves.",
    architecture: [
      "packages/ui — Exporta componentes, hooks (`useTheme`, `useOverlay`), estilos compilados (`acioleui/styles`) e ícones (`acioleui/icons`).",
      "apps/ — Documentação e showcase publicado automaticamente no Netlify para validação visual dos componentes.",
      "Charts SVG puros — `BarChart`, `Sparkline`, `RadialProgress` e `DonutChart` sem depender de engines de gráfico pesadas.",
    ],
    highlights: [
      {
        title: "API pensada para quem consome",
        description:
          "Instalação direta (`npm install acioleui`), imports limpos e componentes compostos (Shell, FormField, Table, Modal, Drawer, Toast).",
      },
      {
        title: "Gráficos leves e acessíveis",
        description:
          "SVGs nativos escolhidos pela pergunta que o dado responde — tendência, comparação discreta, distribuição ou progresso.",
      },
      {
        title: "Consistência Light / Dark",
        description:
          "Tokens centralizados garantem contraste previsível e alternância de tema instantânea em toda a árvore React.",
      },
      {
        title: "Disciplina de biblioteca",
        description:
          "Monorepo organizado com TypeScript base compartilhado, ESLint, Prettier e workflows de CI em `.github/`.",
      },
    ],
  },
  {
    slug: "gamelabs",
    title: "GameLabs",
    tagline: "Launcher e front-end Android estilo console em Kotlin + C++.",
    shortPitch:
      "Transforma smartphones Android em consoles portáteis com motor PlayStation 1 integrado via libretro, navegação por gamepad e serviço de overlay.",
    category: "Mobile / Kotlin",
    accent: "#ef4444",
    accentSoft: "rgba(239, 68, 68, 0.14)",
    year: "2026",
    role: "Engenharia Android, JNI/C++ & UX Mobile",
    connectionToExperience:
      "Evidencia minha versatilidade fora do browser: Android nativo com Kotlin, integração de código C++/CMake, foco em experiência física (controle GameSir X5 Lite) e cuidado visual herdado de Product Design.",
    cardPreview: {
      type: "image",
      src: "/projects/gamelabs/preview.gif",
      alt: "Preview animado da interface landscape do GameLabs no Android",
    },
    showcaseType: "gallery",
    logos: {
      dark: "/projects/gamelabs/logo-dark.png",
      light: "/projects/gamelabs/logo-light.png",
      alt: "GameLabs",
    },
    gallery: [
      {
        src: "/projects/gamelabs/preview.gif",
        alt: "Navegação estilo console do GameLabs no Android",
        caption:
          "Interface horizontal animada 100% navegável por controles físicos.",
        variant: "desktop",
      },
    ],
    repoUrl: "https://github.com/ThiagoAciole/gamelabs",
    stack: [
      "Kotlin",
      "Android SDK",
      "C++",
      "CMake",
      "libretro",
      "Overlay Service",
      "Gamepad API",
    ],
    metrics: [
      { label: "Stack", value: "Kotlin + C++" },
      { label: "PS1 Nativo", value: "libretro" },
      { label: "Formatos", value: "CHD/BIN/PBP" },
      { label: "Controle", value: "100% gamepad" },
    ],
    challenge:
      "Jogar emuladores e jogos Android com controle físico costuma exigir alternar entre aplicativos com interfaces diferentes, sem capa unificada e com dificuldade para encerrar e voltar à biblioteca.",
    solution:
      "Desenvolvi um front-end nativo landscape com navegação horizontal fluida, motor PS1 embarcado via `libretro` (suportando `BIN/CUE`, `CHD`, `PBP` e `ISO`), lançamento integrado para PS2/PSP (NetherSX2, AetherSX2, PPSSPP), capas customizadas e um Overlay Service flutuante.",
    architecture: [
      "app/ (Kotlin) — Interface estilo console, gerenciamento de biblioteca (/Games/<SISTEMA>/ROMs e Covers), Intents para emuladores externos e serviço de sobreposição.",
      "Camada nativa (C++ / CMake) — Integração do core PS1 via `libretro` para execução direta dentro do próprio app.",
      "Overlay Service — Botão flutuante sobre outros aplicativos permitindo encerrar sessões externas e retornar ao GameLabs em 1 clique.",
    ],
    highlights: [
      {
        title: "Integração Kotlin + C++ real",
        description:
          "Não é apenas um launcher de atalhos: incorpora execução nativa de PlayStation 1 compilada via CMake.",
      },
      {
        title: "Hardware-first UX",
        description:
          "Mapeamento dedicado de botões físicos (incluindo atalho ID 110 do GameSir X5 Lite) e foco total em modo paisagem.",
      },
      {
        title: "Ecossistema unificado",
        description:
          "Organiza PS1, PS2, PSP e jogos Android em uma mesma biblioteca com suporte a capas customizadas (.jpg/.png).",
      },
      {
        title: "Controle de ciclo de vida",
        description:
          "Overlay Service gerencia retorno rápido ao launcher mesmo quando o jogo roda em outro processo/emulador.",
      },
    ],
  },
  {
    slug: "enxutoken",
    title: "EnxuToken",
    tagline: "CLI e hook em Node.js que reduz consumo de contexto em agentes de IA.",
    shortPitch:
      "Núcleo agnóstico de sistema e agente que resume saídas longas de shell, JSON e blocos MCP com 93 testes automatizados e estratégia fail-open.",
    category: "IA & Sistemas",
    accent: "#10b981",
    accentSoft: "rgba(16, 185, 129, 0.14)",
    year: "2026",
    role: "Arquitetura CLI, Testes & AI Tooling",
    connectionToExperience:
      "Mostra maturidade em engenharia além da UI: APIs puras e desacopladas, segurança de permissões em disco, cobertura rigorosa de testes (`node --test`) e domínio prático do fluxo com agentes de IA.",
    cardPreview: {
      type: "enxutoken",
    },
    showcaseType: "enxutoken",
    repoUrl: "https://github.com/ThiagoAciole/enxutoken",
    stack: [
      "Node.js 20+",
      "ESM",
      "node --test",
      "CLI",
      "Hooks",
      "sharp (opcional)",
    ],
    metrics: [
      { label: "Testes", value: "93 automatizados" },
      { label: "Deps obrigatórias", value: "0 (zero)" },
      { label: "Segurança", value: "Fail-open" },
      { label: "Licença", value: "MIT" },
    ],
    challenge:
      "Agentes de codificação consomem grandes quantidades de contexto com logs repetitivos, JSONs verbosos e imagens em base64 — encarecendo chamadas e degradando o foco do modelo.",
    solution:
      "Implementei um núcleo puro (`src/core.mjs`) que agrupa linhas repetidas, preserva erros do meio com contexto, minifica JSON e redimensiona imagens (quando `sharp` está instalado). A saída original fica salva localmente para recuperação exata via `enxutoken expand <id>`.",
    architecture: [
      "bin/enxutoken.mjs — Interface de linha de comando (`run`, `reduce`, `expand`, `stats`, `store`, `image`, `doctor`, `cleanup`).",
      "src/core.mjs & filtros — Lógica agnóstica sem acoplamento a nenhum agente específico, garantindo fail-open em caso de erro de escrita.",
      "src/adapters/claude-code.mjs — Adaptador de hook `PostToolUse` seguindo o contrato oficial do Claude Code.",
    ],
    highlights: [
      {
        title: "Zero perda de informação crítica",
        description:
          "Linhas de erro no meio do log são preservadas com contexto ao redor, e qualquer saída reduzida pode ser recuperada integralmente pelo ID.",
      },
      {
        title: "Engenharia defensiva",
        description:
          "Limite de captura (256 MiB), permissões restritas em sistemas Unix, confirmação explícita para `store prune` e fallback seguro.",
      },
      {
        title: "Suite de 93 testes",
        description:
          "Cobre CLI, configuração, núcleo, filtros, JSON, imagens, armazenamento temporário e cenários de falha sem mocks frágeis.",
      },
      {
        title: "Extensível para novos agentes",
        description:
          "Adicionar suporte automático a Gemini CLI, OpenCode ou Codex exige apenas um novo adaptador fino em `src/adapters/`.",
      },
    ],
  },
  {
    slug: "screenshot-draw",
    title: "Screenshot Draw",
    tagline: "Extensão GNOME Shell + editor nativo GTK4/WebKitGTK para anotações.",
    shortPitch:
      "Monitora capturas no Linux, envia notificação com miniatura e abre um editor leve para anotar, ocultar dados sensíveis nos pixels e copiar rápido.",
    category: "Frontend & UI",
    accent: "#f59e0b",
    accentSoft: "rgba(245, 158, 11, 0.14)",
    year: "2026",
    role: "Desktop UX, Arquitetura & Testes",
    connectionToExperience:
      "Demonstra foco extremo em produto, privacidade e acabamento: resolver uma fricção diária com uma interface enxuta, CSP rígida e testes de ponta a ponta.",
    cardPreview: {
      type: "image",
      src: "/projects/screenshot-draw/editor-overview.png",
      alt: "Editor Screenshot Draw aberto com captura de tela",
    },
    showcaseType: "gallery",
    gallery: [
      {
        src: "/projects/screenshot-draw/editor-overview.png",
        alt: "Visão geral do editor Screenshot Draw",
        caption: "Interface compacta focada em anotar e copiar rapidamente.",
        variant: "desktop",
      },
      {
        src: "/projects/screenshot-draw/annotations.png",
        alt: "Anotações com seta, retângulo, texto e caneta",
        caption: "Setas, caixas, texto e traço livre em resolução nativa.",
        variant: "desktop",
      },
      {
        src: "/projects/screenshot-draw/hide.png",
        alt: "Ferramenta para ocultar dados sensíveis",
        caption:
          "Pixelar ou cobrir em preto aplica alteração destrutiva nos pixels.",
        variant: "desktop",
      },
      {
        src: "/projects/screenshot-draw/crop.png",
        alt: "Ferramenta de recorte com aplicar e cancelar",
        caption: "Recorte direto com atalhos de teclado (Enter / Esc).",
        variant: "desktop",
      },
    ],
    repoUrl: "https://github.com/ThiagoAciole/screenshot-draw",
    stack: [
      "JavaScript",
      "GNOME Shell",
      "GJS",
      "GTK4",
      "WebKitGTK 6",
      "Fabric.js",
      "Libadwaita",
    ],
    metrics: [
      { label: "Arquitetura", value: "2 processos" },
      { label: "Rede", value: "connect-src 'none'" },
      { label: "Compatibilidade", value: "GNOME 45–51" },
      { label: "Licença", value: "MIT" },
    ],
    challenge:
      "Anotar uma captura no Linux antes de compartilhar costuma exigir abrir editores pesados, sem fluxo integrado à notificação e com risco de deixar dados sensíveis apenas cobertos por camadas.",
    solution:
      "Separei a extensão em dois processos: um watcher leve dentro do GNOME Shell que dispara notificação com miniatura, e um editor dedicado em GJS/GTK4/WebKitGTK com escrita atômica e ferramentas de ocultação aplicadas diretamente nos pixels.",
    architecture: [
      "extension/extension.js — Observa a pasta de capturas, evita loops e exibe notificação clicável no GNOME Shell.",
      "extension/editor/ — Processo GJS isolado (GTK4 + WebKitGTK) com bridge validada e escrita atômica em disco.",
      "tests/ — Verificação de sintaxe/schema, bridge nativa, monitor de pasta e testes E2E em Chromium.",
    ],
    highlights: [
      {
        title: "Privacidade por padrão",
        description:
          "CSP bloqueia qualquer acesso de rede (`connect-src 'none'`), Fabric.js é empacotado localmente e ocultação altera os pixels reais.",
      },
      {
        title: "Estabilidade no GNOME Shell",
        description:
          "Manter GTK/WebKit fora do processo do Shell evita travar a sessão gráfica em caso de erro.",
      },
      {
        title: "Fluxo pensado em velocidade",
        description:
          "Salva com sufixo sugerido e fecha automaticamente após salvar; copia para a área de transferência em `Ctrl+Shift+C`.",
      },
      {
        title: "Testes e empacotamento",
        description:
          "Scripts `install.sh`, `package.sh` (com validação de arquivos obrigatórios) e `tests/run-all.sh`.",
      },
    ],
  },
  {
    slug: "apolos",
    title: "ApolOS",
    tagline: "Sistema operacional Linux embarcado para consoles portáteis RK3326.",
    shortPitch:
      "Bring-up de hardware no R36H Pro Max com patches de kernel Linux 7.1.2, Device Tree Overlay, suporte Dual-SD, Wi-Fi interno e multilib armhf.",
    category: "IA & Sistemas",
    accent: "#ec4899",
    accentSoft: "rgba(236, 72, 153, 0.14)",
    year: "2026",
    role: "Linux Embarcado, Kernel Patches & UX de Sistema",
    connectionToExperience:
      "É o projeto de maior profundidade técnica em sistemas do portfólio: prova capacidade de investigar bugs em camadas baixas (DRM/MIPI-DSI, MMC, PMIC), ler datasheets/DTBs e documentar decisões com rigor.",
    cardPreview: {
      type: "apolos",
    },
    showcaseType: "apolos",
    logos: {
      dark: "/projects/apolos/apolos-logo.svg",
      light: "/projects/apolos/apolos-logo-light.svg",
      alt: "ApolOS",
    },
    repoUrl: "https://github.com/ThiagoAciole/ApolOS",
    stack: [
      "C",
      "Linux Kernel 7.1.2",
      "Device Tree",
      "Makefile",
      "Python",
      "Shell",
      "OpenGL 3.1",
      "GPL-3.0",
    ],
    metrics: [
      { label: "Boot", value: "~2 segundos" },
      { label: "Painel", value: "1024×768 DSI" },
      { label: "Sistemas", value: "45 emulados" },
      { label: "PortMaster", value: "64 + 32-bit" },
    ],
    challenge:
      "O R36H Pro Max (placa HL-R45H-V22) sofria com tela preta após reativação de DRM, ausência de tecla física FN, conflito de voltagem entre os dois cartões SD e falta de suporte ao carregador DC externo e Wi-Fi interno.",
    solution:
      "Baseado no ZyperOS, apliquei 4 patches no kernel Linux 7.1.2, escrevi um Device Tree Overlay específico para o painel MIPI-DSI 1024×768, adicionei camada multilib `armhf` (Debian 12 bookworm) para ports 32-bit e configurei bind-mounts limpos para `TF1` + `TF2`.",
    architecture: [
      "plastron/buildroot/board/px2/patches/linux/ — Patches para `dw-mipi-dsi`, `panel-generic-dsi`, `mmc_rescan` compartilhado e leitura de carga DC no RK817.",
      "plastron/buildroot/board/r36s/overlays/panel-r45hv22.dts — Sequência de init V22 (169 comandos), `LDO_REG9` sempre ativo para Wi-Fi RTL8188EU e `shared-vqmmc`.",
      "sd/r36s/ & src/device/ — Mapeamento de controles sem tecla FN (`START`/`L3`), montagem exFAT/bind-mount LIFO de `TF2-GAME` e splash nativo 1024×768.",
    ],
    highlights: [
      {
        title: "Patches de kernel em produção",
        description:
          "Correção de `DSI_LPCLK_CTRL` eliminou tela preta ao sair de ports SDL2/PortMaster; serialização MMC estabilizou dual-SD.",
      },
      {
        title: "Compatibilidade 32-bit e 64-bit",
        description:
          "Multilib `armhf` (Debian 12, evitando quebras `t64`) com Mesa Panfrost, GLVND e SDL 2.32.10 cross-compilado.",
      },
      {
        title: "Identidade visual completa",
        description:
          "Temas Claro e Escuro, 10 idiomas, interface web de transferência de arquivos e splashes nativos `1024×768`.",
      },
      {
        title: "Documentação & licenciamento",
        description:
          "Guia de hardware em `docs/devices/r36h-promax.md`, atribuição integral ao upstream (ZyperOS) e conformidade GPL-3.0.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCase | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
