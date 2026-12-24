import Image from "next/image";
import { formatEuros } from "@/lib/money";
import type { Product } from "@/lib/products";
import { QuantityStepper } from "./QuantityStepper";

interface ProductCardProps {
  product: Product;
  quantity: number;
  onChange: (delta: 1 | -1) => void;
}

export function ProductCard({ product, quantity, onChange }: ProductCardProps) {
  return (
    <article
      className={`flex flex-col items-center gap-1 rounded-2xl border-2 bg-white p-2 text-center ${
        quantity > 0 ? "border-brand" : "border-slate-200"
      }`}
    >
      <Image
        src={product.image}
        alt=""
        width={400}
        height={400}
        priority
        className="size-[clamp(3.5rem,12dvh,11rem)] object-contain short:size-14"
      />
      <h2 className="flex grow items-center text-sm leading-tight font-bold text-balance md:text-lg">{product.name}</h2>
      <p className="text-sm text-slate-600 tabular-nums md:text-base">{formatEuros(product.priceCents)}</p>
      <QuantityStepper label={product.name} quantity={quantity} onChange={onChange} />
    </article>
  );
}
