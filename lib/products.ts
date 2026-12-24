export type ProductId = "cerveza" | "cafe" | "licor" | "copas";

export interface Product {
  readonly id: ProductId;
  readonly name: string;
  /** Precio unitario en céntimos. */
  readonly priceCents: number;
  /** Ruta dentro de /public. */
  readonly image: string;
}

export const PRODUCTS: readonly Product[] = [
  {
    id: "cerveza",
    name: "Cerveza / Tinto de verano / Refresco",
    priceCents: 150,
    image: "/cerveza_tinto_refresco.webp",
  },
  { id: "cafe", name: "Café", priceCents: 100, image: "/cafe.webp" },
  { id: "licor", name: "Licor", priceCents: 200, image: "/licor.webp" },
  { id: "copas", name: "Copas", priceCents: 500, image: "/cubalibre.webp" },
];
