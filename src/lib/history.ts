import type { TransferResult } from "./bridge/types";

const KEY = "cash-now:history";
const MAX = 20;

export function loadHistory(): TransferResult[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return []; // dato corrupto: se ignora en vez de romper la página
  }
}

// Inserta o reemplaza por id (el mock emite varias actualizaciones de la misma operación).
export function saveTransfer(t: TransferResult): TransferResult[] {
  const next = [t, ...loadHistory().filter((h) => h.id !== t.id)].slice(0, MAX);
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
