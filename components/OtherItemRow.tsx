import type { OtherItem } from "@/lib/account";
import { formatEuros } from "@/lib/money";
import { QuantityStepper } from "./QuantityStepper";

interface OtherItemRowProps {
  item: OtherItem;
  onChange: (delta: 1 | -1) => void;
  onRemove: () => void;
}

export function OtherItemRow({ item, onChange, onRemove }: OtherItemRowProps) {
  const name = `Otro #${item.id}`;
  return (
    <li
      className={`flex items-center justify-between gap-2 rounded-2xl border-2 bg-white p-2 ${
        item.quantity > 0 ? "border-brand" : "border-slate-200"
      }`}
    >
      <div className="min-w-0 pl-1 leading-tight">
        <p className="font-bold">{name}</p>
        <p className="text-sm text-slate-600 tabular-nums">{formatEuros(item.priceCents)}</p>
      </div>
      <div className="flex items-center gap-2">
        <QuantityStepper label={name} quantity={item.quantity} onChange={onChange} />
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Eliminar ${name}`}
          className="flex size-12 shrink-0 items-center justify-center rounded-xl text-red-700 active:bg-red-100"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3" />
          </svg>
        </button>
      </div>
    </li>
  );
}
