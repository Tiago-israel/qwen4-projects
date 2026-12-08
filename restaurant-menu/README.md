# Wok & Roll — landing page de restaurante

Landing page de restaurante asiático construída em **React + Vite**, seguindo o layout
de referência: hero com prato em destaque, barra de reservas, pratos populares,
menu regular, chamada do app e rodapé com newsletter.

## Como rodar

```bash
npm install
npm run dev
```

Abra <http://localhost:5173>.

## Build

```bash
npm run build    # gera dist/
npm run preview  # serve o build
```

## Estrutura

- `src/components/` — `Header`, `Hero`, `BookingBar`, `Popular`, `MenuSection`,
  `Promo`, `Footer`, mais `Icons` (SVG inline) e `FoodImg` (com fallback de erro)
- `src/data.js` — pratos, preços e imagens (Unsplash)
- `src/index.css` — tokens de design (cores, fontes, raios, sombras) e estilos

## Funcionalidades

- Responsiva (320–1920 px), com menu recolhível no mobile
- Carrossel de pratos populares e carrinho com contador no header
- Menu regular expansível ("View all dishes")
- Reserva de mesa com confirmação e newsletter com estado de sucesso (client-side)
- HTML semântico, foco visível, `prefers-reduced-motion` respeitado

## Design

Tipografia: Fraunces (display, com itálicos) + Manrope (corpo).
Paleta: teal-petróleo (`#0f4650`), amarelo-trigo (`#ffc53d`), vermelho-tomate e
verde-manjericão como acentos; superfície creme (`#faf7f0`).