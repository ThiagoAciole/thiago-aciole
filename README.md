# Thiago Aciole — Portfólio

Site pessoal e portfólio profissional construído em **React**, **TypeScript**, **Vite**, **Radix Themes** e **styled-components**, mantendo a estética minimalista em cartões com suporte a tema claro e escuro.

## O que tem no site

- **Página inicial (`/`)**: status de disponibilidade, resumo da trajetória no iFood (Product Design → Software Engineer i10), download do currículo em PDF, cópia rápida de e-mail, grid de projetos com filtro por área, linha do tempo de experiência e stack.
- **Landing pages dos projetos (`/projetos/:slug`)**:
  - `/projetos/vexto` — Gestão comercial full-stack (desktop e mobile)
  - `/projetos/acioleui` — Design System e biblioteca React com preview interativo
  - `/projetos/gamelabs` — Launcher Android em Kotlin + C++ (`libretro`)
  - `/projetos/enxutoken` — CLI/hook de redução de contexto para agentes de IA
  - `/projetos/screenshot-draw` — Extensão GNOME Shell + editor GTK4/WebKitGTK
  - `/projetos/apolos` — Sistema operacional Linux embarcado para RK3326

## Como rodar

```bash
npm install
npm run dev
```

## Build e lint

```bash
npm run lint
npm run build
npm run preview
```

Os arquivos `public/_redirects` e `vercel.json` garantem fallback de SPA para as rotas `/projetos/:slug`.
