import assert from "node:assert/strict";
import { test } from "node:test";
import {
  accountReducer,
  EMPTY_ACCOUNT,
  getLines,
  getPayment,
  getTotalCents,
  type Account,
  type AccountAction,
} from "../lib/account.ts";
import { formatEuros, pressKey, splitAmount, toCents, type AmountKey } from "../lib/money.ts";

const run = (...actions: AccountAction[]): Account => actions.reduce(accountReducer, EMPTY_ACCOUNT);
const type = (keys: string) => [...keys].reduce((input, key) => pressKey(input, key as AmountKey), "");
const total = (account: Account) => getTotalCents(getLines(account));

test("añadir y quitar productos sin bajar de cero", () => {
  const account = run(
    { type: "changeQuantity", productId: "cafe", delta: 1 },
    { type: "changeQuantity", productId: "cafe", delta: 1 },
    { type: "changeQuantity", productId: "cafe", delta: -1 },
    { type: "changeQuantity", productId: "licor", delta: -1 },
  );
  assert.equal(account.quantities.cafe, 1);
  assert.equal(account.quantities.licor, 0);
  assert.deepEqual(getLines(account).map((line) => line.key), ["cafe"]);
});

test("los Otro son independientes aunque tengan el mismo precio", () => {
  const account = run(
    { type: "addOther", priceCents: 250 },
    { type: "addOther", priceCents: 250 },
    { type: "addOther", priceCents: 75 },
    { type: "changeOtherQuantity", id: 2, delta: 1 },
  );
  assert.deepEqual(getLines(account).map((l) => [l.name, l.quantity, l.subtotalCents]), [
    ["Otro #1", 1, 250],
    ["Otro #2", 2, 500],
    ["Otro #3", 1, 75],
  ]);
});

test("eliminar un Otro no renumera los demás y a cero no se cobra", () => {
  const account = run(
    { type: "addOther", priceCents: 100 },
    { type: "addOther", priceCents: 200 },
    { type: "removeOther", id: 1 },
    { type: "addOther", priceCents: 300 },
    { type: "changeOtherQuantity", id: 2, delta: -1 },
  );
  assert.deepEqual(account.others.map((item) => item.id), [2, 3]);
  assert.deepEqual(getLines(account).map((line) => line.name), ["Otro #3"]);
});

test("precios inválidos rechazados", () => {
  for (const priceCents of [0, -100, 1.5, Number.NaN]) {
    assert.equal(run({ type: "addOther", priceCents }), EMPTY_ACCOUNT);
  }
  for (const input of ["", "0", "0,", "0,00"]) assert.equal(toCents(input), 0);
});

test("total en céntimos", () => {
  const account = run(
    { type: "changeQuantity", productId: "cerveza", delta: 1 },
    { type: "changeQuantity", productId: "cafe", delta: 1 },
    { type: "changeQuantity", productId: "licor", delta: 1 },
    { type: "changeQuantity", productId: "copas", delta: 1 },
    { type: "addOther", priceCents: 10 },
    { type: "addOther", priceCents: 20 },
  );
  assert.equal(total(account), 980);
});

test("botonera: coma, decimales, ceros, límites y borrado", () => {
  assert.equal(type("12,5"), "12,5");
  assert.equal(toCents(type("12,5")), 1250);
  assert.equal(toCents(type("0,05")), 5);
  assert.equal(type(",5"), "0,5");
  assert.equal(type("007"), "7");
  assert.equal(type("1,,239"), "1,23");
  assert.equal(type("123456"), "1234");
  assert.equal(pressKey("12,", "delete"), "12");
  assert.equal(pressKey("12,5", "clear"), "");
  assert.deepEqual(splitAmount("12,5"), { typed: "12,5", padding: "0" });
  assert.deepEqual(splitAmount(""), { typed: "", padding: "0,00" });
});

test("cambio exacto, sobrante e insuficiente", () => {
  assert.deepEqual(getPayment(650, "6,5"), { canRegister: true, changeCents: 0, missingCents: 0 });
  assert.deepEqual(getPayment(650, "20"), { canRegister: true, changeCents: 1350, missingCents: 0 });
  assert.deepEqual(getPayment(650, "6,49"), { canRegister: false, changeCents: 0, missingCents: 1 });
  assert.equal(getPayment(0, "5").canRegister, false);
});

test("reset deja la cuenta vacía, incluida la numeración y lo entregado", () => {
  const account = run(
    { type: "changeQuantity", productId: "copas", delta: 1 },
    { type: "addOther", priceCents: 100 },
    { type: "pressTendered", key: "5" },
    { type: "reset" },
  );
  assert.deepEqual(account, EMPTY_ACCOUNT);
});

test("formato español", () => {
  assert.equal(formatEuros(150), "1,50\u00a0€");
  assert.equal(formatEuros(1300), "13,00\u00a0€");
  assert.equal(formatEuros(2000), "20,00\u00a0€");
});
