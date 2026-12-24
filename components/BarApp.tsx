"use client";

import { useEffect, useReducer, useState } from "react";
import { accountReducer, EMPTY_ACCOUNT, getLines, getPayment, getTotalCents } from "@/lib/account";
import { formatEuros } from "@/lib/money";
import { AppHeader } from "./AppHeader";
import { PaymentScreen } from "./PaymentScreen";
import { SelectionScreen } from "./SelectionScreen";

const CONFIRMATION_MS = 2500;

export function BarApp() {
  const [account, dispatch] = useReducer(accountReducer, EMPTY_ACCOUNT);
  const [screen, setScreen] = useState<"selection" | "payment">("selection");
  /** Cambio del último pago registrado, mientras se muestra la confirmación. */
  const [paidChange, setPaidChange] = useState<number | null>(null);

  const lines = getLines(account);
  const totalCents = getTotalCents(lines);
  const payment = getPayment(totalCents, account.tendered);

  useEffect(() => {
    if (paidChange === null) return;
    const timeout = setTimeout(() => setPaidChange(null), CONFIRMATION_MS);
    return () => clearTimeout(timeout);
  }, [paidChange]);

  const reset = () => {
    dispatch({ type: "reset" });
    setScreen("selection");
    setPaidChange(null);
  };

  const registerPayment = () => {
    if (!payment.canRegister) return;
    reset();
    setPaidChange(payment.changeCents);
  };

  return (
    <div className="flex h-dvh flex-col">
      <AppHeader onReset={reset} />

      {screen === "selection" ? (
        <SelectionScreen
          account={account}
          lines={lines}
          totalCents={totalCents}
          dispatch={dispatch}
          onFinish={() => {
            setPaidChange(null);
            setScreen("payment");
          }}
        />
      ) : (
        <PaymentScreen
          lines={lines}
          totalCents={totalCents}
          tendered={account.tendered}
          payment={payment}
          onKey={(key) => dispatch({ type: "pressTendered", key })}
          onBack={() => setScreen("selection")}
          onRegister={registerPayment}
        />
      )}

      {/* No bloquea los toques: se puede empezar la siguiente cuenta al momento. */}
      <div role="status" className="pointer-events-none fixed inset-x-0 top-20 z-10 flex justify-center px-3">
        {paidChange !== null && (
          <p className="rounded-2xl bg-emerald-700 px-6 py-3 text-center text-lg font-bold text-white shadow-lg">
            ✓ Pago registrado · Cambio {formatEuros(paidChange)}
          </p>
        )}
      </div>
    </div>
  );
}
