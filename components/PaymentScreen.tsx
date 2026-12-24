import type { Line, Payment } from "@/lib/account";
import { formatEuros, type AmountKey } from "@/lib/money";
import { AmountDisplay } from "./AmountDisplay";
import { LineList } from "./LineList";
import { NumericKeypad } from "./NumericKeypad";

interface PaymentScreenProps {
  lines: readonly Line[];
  totalCents: number;
  tendered: string;
  payment: Payment;
  onKey: (key: AmountKey) => void;
  onBack: () => void;
  onRegister: () => void;
}

export function PaymentScreen({ lines, totalCents, tendered, payment, onKey, onBack, onRegister }: PaymentScreenProps) {
  const { canRegister, changeCents, missingCents } = payment;

  return (
    <main className="mx-auto flex min-h-0 w-full max-w-2xl grow flex-col overflow-y-auto wide:max-w-6xl wide:flex-row wide:gap-4 wide:p-4">
      <section aria-label="Resumen" className="flex min-h-36 grow flex-col bg-white wide:min-h-0 wide:rounded-2xl">
        <div className="min-h-0 grow overflow-y-auto px-3">
          <LineList lines={lines} />
        </div>
        <p className="flex shrink-0 items-center justify-between border-y-2 border-slate-900 px-3 py-1.5">
          <span className="text-xl font-bold">TOTAL</span>
          <span className="text-4xl font-extrabold tabular-nums md:text-5xl">{formatEuros(totalCents)}</span>
        </p>
      </section>

      <section aria-label="Cobro" className="flex shrink-0 flex-col gap-1.5 p-2 wide:w-[26rem] wide:justify-center wide:p-0">
        <div className="flex items-stretch gap-1.5">
          <p className="flex grow items-center justify-between gap-2 rounded-xl border-2 border-slate-300 bg-white px-3 py-1">
            <span className="text-sm font-bold text-slate-600">ENTREGADO</span>
            <output className="text-3xl font-extrabold">
              <AmountDisplay input={tendered} />
            </output>
          </p>
          <button
            type="button"
            onClick={() => onKey("clear")}
            disabled={!tendered}
            className="rounded-xl bg-slate-200 px-3 font-bold active:bg-slate-300 disabled:opacity-40"
          >
            LIMPIAR
          </button>
        </div>

        <p
          aria-live="polite"
          className={`flex items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-white ${
            canRegister ? "bg-emerald-700" : "bg-amber-700"
          }`}
        >
          <span className="text-xl font-bold">{canRegister ? "CAMBIO" : "FALTAN"}</span>
          <span className="text-4xl font-extrabold tabular-nums md:text-5xl">
            {formatEuros(canRegister ? changeCents : missingCents)}
          </span>
        </p>

        <NumericKeypad onKey={onKey} />

        <div className="grid grid-cols-[1fr_2fr] gap-1.5">
          <button type="button" onClick={onBack} className="h-16 short:h-14 rounded-2xl border-2 border-slate-400 bg-white text-lg font-extrabold active:bg-slate-200">
            CORREGIR
          </button>
          <button
            type="button"
            disabled={!canRegister}
            onClick={onRegister}
            className="h-16 short:h-14 rounded-2xl bg-brand text-lg font-extrabold text-white active:bg-brand-dark disabled:bg-slate-300 disabled:text-slate-500"
          >
            REGISTRAR PAGO
          </button>
        </div>
      </section>
    </main>
  );
}
