/**
 * Importes siempre en céntimos enteros. Lo que se teclea en las botoneras es un
 * texto ("12,5") que se convierte a céntimos sin pasar por decimales.
 */

const MAX_INTEGER_DIGITS = 4;
const MAX_DECIMALS = 2;

export type AmountKey =
  | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9"
  | ","
  | "delete"
  | "clear";

const euroFormat = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

export function formatEuros(cents: number): string {
  return euroFormat.format(cents / 100);
}

/** Devuelve el nuevo texto tras pulsar una tecla. Ignora las pulsaciones no válidas. */
export function pressKey(input: string, key: AmountKey): string {
  if (key === "clear") return "";
  if (key === "delete") return input.slice(0, -1);
  if (key === ",") {
    if (input.includes(",")) return input;
    return `${input || "0"},`;
  }

  const [integer, decimals] = input.split(",");
  if (decimals !== undefined) {
    return decimals.length < MAX_DECIMALS ? input + key : input;
  }
  if (integer === "0") return key;
  return integer.length < MAX_INTEGER_DIGITS ? input + key : input;
}

export function toCents(input: string): number {
  const [integer, decimals = ""] = input.split(",");
  return Number(integer || "0") * 100 + Number(decimals.padEnd(MAX_DECIMALS, "0"));
}

/**
 * Separa un importe en lo ya tecleado y el relleno hasta los dos decimales,
 * para mostrar "12,00 €" sin ocultar qué se ha pulsado realmente.
 */
export function splitAmount(input: string): { typed: string; padding: string } {
  if (!input) return { typed: "", padding: "0,00" };
  const decimals = input.split(",")[1];
  const padding =
    decimals === undefined ? ",00" : "0".repeat(MAX_DECIMALS - decimals.length);
  return { typed: input, padding };
}
