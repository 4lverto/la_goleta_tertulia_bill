"use client";

import { useEffect, useRef, useState } from "react";
import { pressKey, toCents } from "@/lib/money";
import { AmountDisplay } from "./AmountDisplay";
import { NumericKeypad } from "./NumericKeypad";

interface PriceDialogProps {
  title: string;
  onConfirm: (priceCents: number) => void;
  onCancel: () => void;
}

export function PriceDialog({ title, onConfirm, onCancel }: PriceDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [input, setInput] = useState("");
  const priceCents = toCents(input);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onCancel}
      aria-label={`Precio de ${title}`}
      className="m-auto mb-0 w-full max-w-md rounded-t-3xl bg-slate-100 p-3 text-slate-900 backdrop:bg-black/50 sm:mb-auto sm:rounded-3xl"
    >
      <div className="flex items-center justify-between pb-2">
        <h2 className="pl-1 text-xl font-bold">Precio de {title}</h2>
        <button type="button" onClick={onCancel} className="h-12 rounded-xl px-3 font-bold text-slate-600 active:bg-slate-200">
          CANCELAR
        </button>
      </div>
      <output className="mb-2 block rounded-xl bg-white p-3 text-right text-4xl font-extrabold">
        <AmountDisplay input={input} />
      </output>
      <NumericKeypad onKey={(key) => setInput((current) => pressKey(current, key))} />
      <button
        type="button"
        disabled={priceCents === 0}
        onClick={() => onConfirm(priceCents)}
        className="mt-2 h-14 w-full rounded-xl bg-brand text-xl font-extrabold text-white active:bg-brand-dark disabled:bg-slate-300 disabled:text-slate-500"
      >
        CONFIRMAR
      </button>
    </dialog>
  );
}
