import { pressKey, toCents, type AmountKey } from "./money.ts";
import { PRODUCTS, type ProductId } from "./products.ts";

export interface OtherItem {
  /** Correlativo dentro de la cuenta: se muestra como "Otro #n". */
  readonly id: number;
  readonly priceCents: number;
  readonly quantity: number;
}

export interface Account {
  readonly quantities: Readonly<Record<ProductId, number>>;
  readonly others: readonly OtherItem[];
  readonly nextOtherId: number;
  /** Dinero entregado, tal y como se ha tecleado. */
  readonly tendered: string;
}

export type AccountAction =
  | { type: "changeQuantity"; productId: ProductId; delta: 1 | -1 }
  | { type: "addOther"; priceCents: number }
  | { type: "changeOtherQuantity"; id: number; delta: 1 | -1 }
  | { type: "removeOther"; id: number }
  | { type: "pressTendered"; key: AmountKey }
  | { type: "reset" };

export const EMPTY_ACCOUNT: Account = {
  quantities: { cerveza: 0, cafe: 0, licor: 0, copas: 0 },
  others: [],
  nextOtherId: 1,
  tendered: "",
};

const step = (quantity: number, delta: 1 | -1) => Math.max(0, quantity + delta);

export function accountReducer(account: Account, action: AccountAction): Account {
  switch (action.type) {
    case "changeQuantity":
      return {
        ...account,
        quantities: {
          ...account.quantities,
          [action.productId]: step(account.quantities[action.productId], action.delta),
        },
      };
    case "addOther":
      if (!Number.isInteger(action.priceCents) || action.priceCents <= 0) return account;
      return {
        ...account,
        others: [
          ...account.others,
          { id: account.nextOtherId, priceCents: action.priceCents, quantity: 1 },
        ],
        nextOtherId: account.nextOtherId + 1,
      };
    case "changeOtherQuantity":
      return {
        ...account,
        others: account.others.map((item) =>
          item.id === action.id
            ? { ...item, quantity: step(item.quantity, action.delta) }
            : item,
        ),
      };
    case "removeOther":
      return { ...account, others: account.others.filter((item) => item.id !== action.id) };
    case "pressTendered":
      return { ...account, tendered: pressKey(account.tendered, action.key) };
    case "reset":
      return EMPTY_ACCOUNT;
  }
}

export interface Line {
  readonly key: string;
  readonly name: string;
  readonly quantity: number;
  readonly unitCents: number;
  readonly subtotalCents: number;
}

/** Líneas a cobrar: solo las que tienen al menos una unidad. */
export function getLines(account: Account): Line[] {
  const items = [
    ...PRODUCTS.map((product) => ({
      key: product.id as string,
      name: product.name,
      quantity: account.quantities[product.id],
      unitCents: product.priceCents,
    })),
    ...account.others.map((item) => ({
      key: `otro-${item.id}`,
      name: `Otro #${item.id}`,
      quantity: item.quantity,
      unitCents: item.priceCents,
    })),
  ];
  return items
    .filter((item) => item.quantity > 0)
    .map((item) => ({ ...item, subtotalCents: item.quantity * item.unitCents }));
}

export function getTotalCents(lines: readonly Line[]): number {
  return lines.reduce((total, line) => total + line.subtotalCents, 0);
}

export interface Payment {
  readonly canRegister: boolean;
  readonly changeCents: number;
  readonly missingCents: number;
}

export function getPayment(totalCents: number, tendered: string): Payment {
  const difference = toCents(tendered) - totalCents;
  return {
    canRegister: totalCents > 0 && difference >= 0,
    changeCents: Math.max(0, difference),
    missingCents: Math.max(0, -difference),
  };
}
