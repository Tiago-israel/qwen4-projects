# Clima Agora

Aplicação web de previsão do tempo: busca de cidades, condições atuais,
previsão das próximas 24 horas e dos próximos 7 dias, cidades favoritas e
alternância entre graus Celsius e Fahrenheit. Interface em português
brasileiro, responsiva e acessível.

## Tecnologias

- React 19 + TypeScript
- Vite
- CSS puro (sem framework de UI)
- Fetch API
- localStorage para persistência
- lucide-react para ícones

## Requisitos

- Node.js com npm (testado com Node v24.15.0 e npm 11.12.1)
- Acesso à internet para consultar a Open-Meteo (não é necessária chave de API)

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

O projeto não possui lint nem testes automatizados (dependências mínimas).

## Funcionalidades

- Busca de cidades pela API de geocodificação da Open-Meteo com resultados em
  tempo de digitação (debounce de 300 ms, mínimo de 2 caracteres); Enter ou o
  botão buscam imediatamente; a lista de resultados navega por setas, confirma
  com Enter e fecha com Escape ou clique fora
- Card principal: temperatura atual, condição em português, máxima/mínima do
  dia, sensação térmica e "Dados atualizados às HH:mm" no horário local da cidade
- Detalhes: umidade relativa, vento (km/h), precipitação (mm), nascer e pôr do sol
- Próximas 24 horas com rolagem horizontal, sem horas anteriores ao horário
  atual da cidade
- Previsão de até 7 dias com "Hoje" e nomes dos dias em português
- Favoritos identificados pelo id da geocodificação; a cidade padrão (Juiz de
  Fora) tem o identificador resolvido pela geocodificação ao ser favoritada,
  com mensagem e nova tentativa em caso de falha
- Unidade °C/°F reconsultando a API (sem conversão manual e sem dupla
  conversão); vento em km/h e precipitação em mm são mantidos
- Persistência em localStorage (`clima-agora:favorites`,
  `clima-agora:temperature-unit`, `clima-agora:last-city`) com validação dos
  dados e fallback em memória quando o localStorage está indisponível
- Estados de carregamento (skeletons), erro da previsão com "Tentar novamente",
  erro de busca separado, busca sem resultados e dados ausentes exibidos como "--"
- Requisições concorrentes canceladas com AbortController: respostas antigas
  não sobrescrevem a seleção mais recente e cancelamentos não aparecem como erro
- Temas visuais por condição (ensolarado, nublado, chuva, neve, tempestade) e
  fundo mais profundo à noite; responsivo a partir de 320 px; foco visível;
  `prefers-reduced-motion` respeitado

## Dados

- Previsão: [Open-Meteo](https://open-meteo.com/)
  (`https://api.open-meteo.com/v1/forecast`)
- Geocodificação: `https://geocoding-api.open-meteo.com/v1/search`
- Horários e dias seguem o fuso horário retornado pela API para a cidade
  (`timezone=auto`), sem conversão para o fuso do navegador.

## Limitações conhecidas

- Favoritos, unidade e última cidade ficam apenas no navegador (localStorage);
  não há conta nem sincronização entre dispositivos.
- A aplicação depende da disponibilidade da Open-Meteo; sem rede, exibe mensagem
  de erro com opção de nova tentativa.
- A cidade padrão usa coordenadas fixas locais para a consulta inicial; o
  identificador definitivo é resolvido pela geocodificação apenas ao favoritar.
- Não há testes automatizados nem lint no projeto.