# Tarefas

App de gerenciamento de tarefas em React + Vite, com interface moderna, motion e microinterações.

## Stack

- React 19 + Vite
- Tailwind CSS v4 (tokens em `src/index.css`)
- motion (Framer Motion) — animações de lista, drag para reordenar, springs e transições de layout

## Funcionalidades

- Criar, concluir, editar (duplo clique no título) e excluir tarefas
- Desfazer exclusão e limpar concluídas (toast com "Desfazer")
- Filtros Todas / Ativas / Concluídas com contadores
- Arrastar pela alça para reordenar (squash & stretch no drag)
- Prioridades (Baixa/Média/Alta) com chips no card e no composer
- Progresso do dia em anel "líquido" com onda animada
- Direção visual cinética: índigo profundo + coral, mesh gradient de fundo e
  burst de partículas ao concluir uma tarefa
- Persistência em `localStorage` (tarefas em `tarefas.v1`, tema em `tema.v1`)
- Tema claro/escuro: segue o sistema por padrão, toggle no header salva a preferência
- Acessibilidade: foco visível, `aria-live`, suporte a `prefers-reduced-motion`

## Rodar

```sh
npm install
npm run dev
```

Build de produção: `npm run build`.