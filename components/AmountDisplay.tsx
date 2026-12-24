import { splitAmount } from "@/lib/money";

/** Importe que se está tecleando: en gris lo que aún no se ha pulsado. */
export function AmountDisplay({ input }: { input: string }) {
  const { typed, padding } = splitAmount(input);
  return (
    <span className="whitespace-nowrap tabular-nums">
      {typed}
      <span className="text-slate-400">{padding}</span> €
    </span>
  );
}
