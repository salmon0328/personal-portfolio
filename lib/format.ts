import type { Pitch } from "./content";

export function formatMoney(value: number, currency = "$") {
  const digits = Number.isInteger(value) ? 0 : 2;
  return `${currency}${value.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
}

export function upside(p: Pitch) {
  if (!p.priceAtPitch || !p.target) return undefined;
  return (p.target / p.priceAtPitch - 1) * 100;
}
