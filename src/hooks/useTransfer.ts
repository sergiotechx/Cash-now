"use client";

import { useEffect, useState } from "react";
import { useAccount } from "wagmi";
import { createMockProvider } from "@/lib/bridge/mock";
import type { TransferResult } from "@/lib/bridge/types";
import { realProvider } from "@/lib/bridge/real";
import { loadHistory, saveTransfer } from "@/lib/history";

// Cambiar a `real` en un solo lugar cuando exista el puente verdadero.
// NEXT_PUBLIC_BRIDGE=real activa el proveedor real (aún sin implementar).
const provider = process.env.NEXT_PUBLIC_BRIDGE === "real" ? realProvider : createMockProvider();

export function useTransfer() {
  const { address } = useAccount();
  const [transfer, setTransfer] = useState<TransferResult | null>(null);
  const [history, setHistory] = useState<TransferResult[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // localStorage solo existe en el cliente: se lee tras hidratar para evitar diferencias con el HTML del servidor.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setHistory(loadHistory()), []);

  async function send(copAmount: number, destination: string) {
    if (!address) return;
    setBusy(true);
    setError(null);
    try {
      await provider.execute({ copAmount, sender: address, destination: destination.trim() }, (t) => {
        setTransfer(t);
        setHistory(saveTransfer(t));
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo completar la transferencia, intenta de nuevo.");
    } finally {
      setBusy(false);
    }
  }

  return { address, transfer, history, busy, error, send };
}
