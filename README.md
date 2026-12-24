# La Goleta · Cobro rápido

Web estática para calcular la cuenta y el cambio en el bar. Sin backend, sin
base de datos y sin guardar nada: al recargar la página se empieza de cero.

## Desarrollo

Requiere Node.js 22.18 o posterior.

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # lógica de cuenta y dinero
npm run lint
npm run build    # genera la web estática en out/
```

## Cloudflare Pages

| Ajuste | Valor |
|---|---|
| Comando de build | `npm run build` |
| Directorio de salida | `out` |
| Variable de entorno | `NODE_VERSION=22` |

## Estructura

- `lib/products.ts`: productos y precios (en céntimos).
- `lib/money.ts`: botoneras y formato de importes.
- `lib/account.ts`: estado de la cuenta, totales y cambio.
- `components/`: interfaz. `BarApp.tsx` alterna entre selección y cobro.
- `public/`: logotipo (`lagoleta.webp`) e imágenes de producto
  (`cerveza_tinto_refresco.webp`, `cafe.webp`, `licor.webp`, `cubalibre.webp`).
