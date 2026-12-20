"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { History } from "@/components/History";
import { QuoteSummary } from "@/components/QuoteSummary";
import { RouteSteps } from "@/components/RouteSteps";
import { StellarDestination } from "@/components/StellarDestination";
import { useTransfer } from "@/hooks/useTransfer";
import { getQuote } from "@/lib/quote";
import { stellarAddressError } from "@/lib/stellar";

export function SwapForm() {
  const { address, transfer, history, busy, error, send } = useTransfer();
  const [cop, setCop] = useState("");
  const [destination, setDestination] = useState("");

  const amount = Number(cop.replace(/[^\d.]/g, ""));
  const quote = getQuote(amount);
  const tooSmall = amount > 0 && quote.usdcNet === 0;
  const canSend = !!address && quote.usdcNet > 0 && !stellarAddressError(destination) && !busy;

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
          <Button disabled={!canSend} onClick={() => send(amount, destination)}>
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
