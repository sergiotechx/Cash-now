"use client";

import { useEffect, useState } from "react";
import { useAccount } from "wagmi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { History } from "@/components/History";
import { QuoteSummary } from "@/components/QuoteSummary";
import { RouteSteps } from "@/components/RouteSteps";
import { StellarDestination } from "@/components/StellarDestination";
import { createMockProvider } from "@/lib/bridge/mock";
import type { TransferResult } from "@/lib/bridge/types";
import { loadHistory, saveTransfer } from "@/lib/history";
import { getQuote } from "@/lib/quote";
import { stellarAddressError } from "@/lib/stellar";

const provider = createMockProvider();

export function SwapForm() {
  const { address } = useAccount();
  const [cop, setCop] = useState("");
  const [destination, setDestination] = useState("");
  const [transfer, setTransfer] = useState<TransferResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<TransferResult[]>([]);

  // localStorage solo existe en el cliente: se lee tras hidratar para evitar diferencias con el HTML del servidor.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setHistory(loadHistory()), []);

  const amount = Number(cop.replace(/[^\d.]/g, ""));
  const quote = getQuote(amount);
  const tooSmall = amount > 0 && quote.usdcNet === 0;
  const canSend = !!address && quote.usdcNet > 0 && !stellarAddressError(destination) && !busy;

  async function send() {
    if (!address) return;
    setBusy(true);
    setError(null);
    try {
      await provider.execute({ copAmount: amount, sender: address, destination: destination.trim() }, (t) => {
        setTransfer(t);
        setHistory(saveTransfer(t));
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo completar la transferencia, intenta de nuevo.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Enviar pesos a USDC en Stellar</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm">
          Monto en pesos (COPm, Celo)
          <Input inputMode="decimal" placeholder="100000" value={cop} onChange={(e) => setCop(e.target.value)} />
        </label>
        <StellarDestination value={destination} onChange={setDestination} />
        {tooSmall && <p className="text-xs text-red-600">El monto no alcanza a cubrir las comisiones del puente.</p>}
        <QuoteSummary quote={quote} />
        <Button disabled={!canSend} onClick={send}>
          {busy ? "Enviando…" : address ? "Enviar" : "Conecta MetaMask para enviar"}
        </Button>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        {transfer && <RouteSteps steps={transfer.steps} />}
      </CardContent>
    </Card>
    <History items={history} />
    </>
  );
}
