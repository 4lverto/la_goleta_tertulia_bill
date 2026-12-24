import type { AmountKey } from "@/lib/money";

const KEYS: readonly AmountKey[] = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ",", "0", "delete"];
const LABELS: Partial<Record<AmountKey, string>> = { ",": "Coma decimal", delete: "Borrar" };

export function NumericKeypad({ onKey }: { onKey: (key: AmountKey) => void }) {
  return (
    <div className="grid grid-cols-3 gap-1.5">
      {KEYS.map((key) => (
        <button
          key={key}
          type="button"
          onClick={() => onKey(key)}
          aria-label={LABELS[key]}
          className="h-[clamp(3rem,7dvh,4.5rem)] rounded-xl border border-slate-300 bg-white text-2xl font-bold short:h-11 active:bg-slate-200"
        >
          {key === "delete" ? "⌫" : key}
        </button>
      ))}
    </div>
  );
}
