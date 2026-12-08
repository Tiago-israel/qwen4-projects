# qwen4-benchmark

Monorepo que reúne os subprojetos do benchmark. Cada subprojeto é uma aplicação
web independente (React + Vite), com seu próprio `package.json`, lockfile e
README — eles usam versões diferentes de React e Vite, por isso não são
unificados em um único workspace.

## Subprojetos

| Pasta | Descrição | Stack |
| --- | --- | --- |
| [`forecast`](./forecast) | **Clima Agora** — previsão do tempo com Open-Meteo: condições atuais, próximas 24 horas, 7 dias, favoritos e °C/°F. | React 19, TypeScript, Vite |
| [`pokeatlas`](./pokeatlas) | **PokéAtlas** — catálogo de Pokémon com busca, filtro por tipo, favoritos e detalhes (PokéAPI). | React 19, TypeScript, Vite |
| [`restaurant-menu`](./restaurant-menu) | **Wok & Roll** — landing page de restaurante asiático. | React 18, Vite 5 |
| [`task-app`](./task-app) | **Tarefas** — gerenciador de tarefas com animações e microinterações. | React 19, Tailwind CSS v4, motion, Vite |

## Requisitos

- Node.js 20 ou superior
- npm

## Como usar

Instalar as dependências de todos os subprojetos:

```bash
npm run install:all
```

Rodar um subprojeto em modo de desenvolvimento:

```bash
npm run dev:forecast
npm run dev:pokeatlas
npm run dev:restaurant-menu
npm run dev:task-app
```

Comandos que percorrem todos os subprojetos:

```bash
npm run build:all       # build de produção de cada um
npm run typecheck:all   # checagem de tipos (projetos TypeScript)
npm run lint:all        # lint (onde configurado)
```

Também é possível entrar em qualquer pasta e usar os scripts do próprio
subprojeto (`npm install`, `npm run dev`, `npm run build`).

## Estrutura

```
qwen4-benchmark/
├── forecast/          # Clima Agora
├── pokeatlas/         # PokéAtlas
├── restaurant-menu/   # Wok & Roll
├── task-app/          # Tarefas
├── scripts/
│   └── run-all.mjs    # executa um comando npm em todos os subprojetos
└── package.json       # scripts de orquestração
```
