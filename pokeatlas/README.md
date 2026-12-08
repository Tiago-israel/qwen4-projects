# PokéAtlas

Catálogo interativo de Pokémon com busca por nome ou número, filtro por tipo,
paginação, favoritos persistidos e modal de detalhes — tudo em português
brasileiro, com dados da PokéAPI.

## Tecnologias

- React 19 + TypeScript
- Vite
- CSS puro (sem framework de UI)
- Fetch API
- localStorage para favoritos
- lucide-react para ícones

## Requisitos

- Node.js com npm (testado com Node v24.15.0 e npm 11.12.1)
- Acesso à internet para consultar a PokéAPI

## Instalação e execução

```sh
npm install
npm run dev
```

Build de produção:

```sh
npm run build
npm run preview
```

## Validação

```sh
npm run typecheck   # tsc --noEmit
npm run build       # typecheck + vite build
```

O projeto não possui script de lint nem testes automatizados (nenhum foi
adicionado para manter as dependências mínimas exigidas pelo escopo).

## Funcionalidades

- Grade de cards com 24 Pokémon por página, ordenados pelo ID crescente
- Busca por trecho do nome (sem diferenciar maiúsculas/minúsculas) ou por ID
  numérico exato ("25" e "025" encontram o mesmo Pokémon)
- Filtro por tipo (18 tipos com nomes em português), combinável com busca e favoritos
- Favoritos salvos em localStorage (`poke-atlas:favorites`), com filtro
  "Mostrar apenas favoritos"
- Modal de detalhes: imagem, número, tipos, altura (m), peso (kg), habilidades
  (com marcação de ocultas) e seis estatísticas com barras em CSS puro
- Estados de carregamento (skeletons), erro do catálogo, erro do filtro de tipo,
  erro por card com nova tentativa, e estados vazios com orientação
- Paginação com botões Anterior/Próxima e contador "Página X de Y"
- Interface responsiva a partir de 320 px, foco visível, navegação por teclado
  no modal (Escape fecha e devolve o foco) e respeito a `prefers-reduced-motion`

## Dados

- Fonte: [PokéAPI](https://pokeapi.co/)
- O número exibido em cada card é o ID do recurso retornado pela API. O índice
  inclui formas alternativas com IDs altos, portanto esse número não
  corresponde necessariamente ao da Pokédex Nacional.

## Limitações conhecidas

- Os favoritos ficam apenas no navegador (localStorage); não há conta nem
  sincronização entre dispositivos.
- A aplicação depende da disponibilidade da PokéAPI; sem rede, exibe mensagens
  de erro com opção de nova tentativa.
- As imagens vêm do CDN da API; quando uma URL falha ao carregar, um placeholder
  acessível é exibido.
- Não há testes automatizados nem lint no projeto.