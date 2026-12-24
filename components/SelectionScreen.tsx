"use client";

import { useRef, useState, type Dispatch } from "react";
import type { Account, AccountAction, Line } from "@/lib/account";
import { formatEuros } from "@/lib/money";
import { PRODUCTS } from "@/lib/products";
import { LineList } from "./LineList";
import { OtherItemRow } from "./OtherItemRow";
import { PriceDialog } from "./PriceDialog";
import { ProductCard } from "./ProductCard";

interface SelectionScreenProps {
  account: Account;
  lines: readonly Line[];
  totalCents: number;
  dispatch: Dispatch<AccountAction>;
  onFinish: () => void;
}

export function SelectionScreen({ account, lines, totalCents, dispatch, onFinish }: SelectionScreenProps) {
  const [askingPrice, setAskingPrice] = useState(false);
  const othersRef = useRef<HTMLUListElement>(null);
  const units = lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <main className="flex min-h-0 grow flex-col wide:flex-row">
      <div className="min-h-0 grow overflow-y-auto p-2 md:p-4">
        <div className="mx-auto flex max-w-3xl flex-col gap-2 md:gap-4">
          <div className="grid grid-cols-2 gap-2 md:gap-4">
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantity={account.quantities[product.id]}
                onChange={(delta) => dispatch({ type: "changeQuantity", productId: product.id, delta })}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setAskingPrice(true)}
            className="min-h-14 shrink-0 rounded-2xl border-2 border-dashed border-brand bg-white text-lg font-extrabold text-brand active:bg-blue-50"
          >
            + AÑADIR OTRO
          </button>

          {account.others.length > 0 && (
            <ul ref={othersRef} className="flex flex-col gap-2">
              {account.others.map((item) => (
                <OtherItemRow
                  key={item.id}
                  item={item}
                  onChange={(delta) => dispatch({ type: "changeOtherQuantity", id: item.id, delta })}
                  onRemove={() => dispatch({ type: "removeOther", id: item.id })}
                />
              ))}
            </ul>
          )}
        </div>
      </div>

      <aside className="flex shrink-0 flex-col border-t border-slate-200 bg-white p-3 wide:w-96 wide:border-t-0 wide:border-l">
        <div className="hidden min-h-0 grow overflow-y-auto wide:block">
          {lines.length > 0 ? (
            <LineList lines={lines} />
          ) : (
            <p className="pt-6 text-center text-slate-500">Sin consumiciones</p>
          )}
        </div>
        <div className="flex items-center justify-between gap-3 wide:flex-col wide:items-stretch wide:pt-3">
          <p className="leading-tight wide:flex wide:items-end wide:justify-between">
            <span className="block text-sm text-slate-500">
              {units} {units === 1 ? "unidad" : "unidades"}
            </span>
            <span className="block text-3xl font-extrabold tabular-nums wide:text-4xl">{formatEuros(totalCents)}</span>
          </p>
          <button
            type="button"
            disabled={lines.length === 0}
            onClick={onFinish}
            className="h-16 grow rounded-2xl bg-brand text-xl font-extrabold text-white active:bg-brand-dark disabled:bg-slate-300 disabled:text-slate-500 wide:grow-0"
          >
            FINALIZAR
          </button>
        </div>
      </aside>

      {askingPrice && (
        <PriceDialog
          title={`Otro #${account.nextOtherId}`}
          onCancel={() => setAskingPrice(false)}
          onConfirm={(priceCents) => {
            dispatch({ type: "addOther", priceCents });
            setAskingPrice(false);
            // Deja a la vista la línea recién creada.
            requestAnimationFrame(() => othersRef.current?.lastElementChild?.scrollIntoView({ block: "nearest" }));
          }}
        />
      )}
    </main>
  );
}
