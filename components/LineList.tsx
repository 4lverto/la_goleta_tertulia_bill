import type { Line } from "@/lib/account";
import { formatEuros } from "@/lib/money";

/** Resumen de la cuenta: unidades, nombre, precio unitario y subtotal. */
export function LineList({ lines }: { lines: readonly Line[] }) {
  return (
    <ul className="divide-y divide-slate-200">
      {lines.map((line) => (
        <li key={line.key} className="flex items-center gap-3 py-1.5">
          <span className="min-w-9 text-right font-extrabold tabular-nums">{line.quantity} ×</span>
          <span className="min-w-0 grow leading-tight">
            <span className="block font-semibold">{line.name}</span>
            <span className="block text-sm text-slate-500 tabular-nums">{formatEuros(line.unitCents)}</span>
          </span>
          <span className="font-bold whitespace-nowrap tabular-nums">{formatEuros(line.subtotalCents)}</span>
        </li>
      ))}
    </ul>
  );
}
