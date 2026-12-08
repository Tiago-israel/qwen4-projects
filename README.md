# qwen4-benchmark

Hub React que reúne os apps do benchmark Qwen4. Em uma única tela você escolhe
um app, vê ele rodando ao vivo, testa em largura de computador, tablet ou
celular e abre em tela cheia.

**Site publicado:** <https://qwen4-projects-one.vercel.app/>

Cada app continua independente, com seu próprio `package.json`, lockfile e
README. Eles usam versões diferentes de React e Vite, por isso não formam um
único workspace.

## Apps

| Pasta | Descrição | Stack |
| --- | --- | --- |
| [`forecast`](./forecast) | **Clima Agora**: previsão do tempo com Open-Meteo, favoritos e °C/°F. | React 19, TypeScript, Vite |
| [`pokeatlas`](./pokeatlas) | **PokéAtlas**: catálogo de Pokémon com busca, filtro por tipo e favoritos (PokéAPI). | React 19, TypeScript, Vite |
| [`restaurant-menu`](./restaurant-menu) | **Wok & Roll**: landing page de restaurante asiático. | React 18, Vite 5 |
| [`task-app`](./task-app) | **Tarefas**: gerenciador de tarefas com animações e microinterações. | React 19, Tailwind CSS 4, motion, Vite |

## Requisitos

- Node.js 20 ou superior
- npm

## Primeiros passos

Instale as dependências do hub e de todos os apps:

```bash
npm run install:all
```

Suba o hub e todos os apps de uma vez:

```bash
npm run dev:all
```

Abra <http://localhost:5170>. Cada app roda no próprio servidor:

| Servidor | Porta |
| --- | --- |
| Hub | 5170 |
| `forecast` | 5171 |
| `pokeatlas` | 5172 |
| `restaurant-menu` | 5173 |
| `task-app` | 5174 |

Se algum app estiver desligado, o hub avisa na lista e na prévia, e a prévia
aparece sozinha quando o servidor subir. Para rodar só um app (ou só o hub):

```bash
npm run dev                # só o hub
npm run dev:forecast       # só o forecast
npm run dev:pokeatlas
npm run dev:restaurant-menu
npm run dev:task-app
```

## Build

```bash
npm run build
npm run preview
```

`npm run build` compila o hub em `dist/` e cada app em `dist/apps/<pasta>/`
(com caminhos relativos), então o resultado pode ser publicado como um site
estático em qualquer subpasta. Se as dependências de algum app ainda não
estiverem instaladas, o build as instala (`npm ci`) antes de compilar, então
basta `npm install` na raiz em ambientes limpos como CI e Vercel.
`npm run build:hub` compila só o hub, sem os apps.

### Publicar na Vercel

Importe o repositório sem alterar nada: o comando de build é `npm run build` e
a pasta de saída é `dist`. A versão atual está em
<https://qwen4-projects-one.vercel.app/>.

## Outros comandos

```bash
npm run typecheck       # tipos do hub
npm run typecheck:all   # tipos do hub e dos apps TypeScript
npm run lint:all        # lint dos apps que têm lint configurado
```

## Como o hub funciona

- A lista de apps, as descrições e as portas ficam em
  [`hub.config.json`](./hub.config.json). Os scripts e a interface leem esse
  mesmo arquivo.
- O app selecionado fica no hash da URL (`#forecast`, `#task-app`), então dá
  para compartilhar um link direto. As teclas ↑ e ↓ alternam entre os apps.
- Em desenvolvimento, a prévia é um `iframe` apontando para o servidor de cada
  app. No build, aponta para `apps/<pasta>/`.

### Adicionar um app

1. Coloque o app em uma nova pasta na raiz.
2. Inclua uma entrada em `projects` no [`hub.config.json`](./hub.config.json),
   com `id` igual ao nome da pasta e uma porta livre.
3. Adicione o script `dev:<id>` no [`package.json`](./package.json), seguindo os
   existentes.

## Estrutura

```
qwen4-benchmark/
├── src/               # app do hub (React + TypeScript)
├── public/
├── scripts/
│   ├── dev-all.mjs    # sobe hub e apps, cada um na sua porta
│   ├── build-all.mjs  # build do hub + apps em dist/apps/
│   └── run-all.mjs    # roda um comando npm em cada app
├── hub.config.json    # registro de apps e portas
├── forecast/          # Clima Agora
├── pokeatlas/         # PokéAtlas
├── restaurant-menu/   # Wok & Roll
└── task-app/          # Tarefas
```
