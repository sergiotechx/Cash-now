"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { StellarDestination } from "@/components/StellarDestination";
import { QuoteSummary } from "@/components/QuoteSummary";
import { getQuote } from "@/lib/quote";

const fmt = (n: number, d = 2) => n.toLocaleString("es-CO", { minimumFractionDigits: d, maximumFractionDigits: d });

export function SwapForm() {
  const [cop, setCop] = useState("");
  const [destination, setDestination] = useState("");
  const amount = Number(cop.replace(/[^\d.]/g, ""));
  const quote = getQuote(amount);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Enviar pesos a USDC en Stellar</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm">
          Monto en pesos (COPm, Celo)
          <Input
            inputMode="decimal"
            placeholder="100000"
            value={cop}
            onChange={(e) => setCop(e.target.value)}
          />
        </label>
        <StellarDestination value={destination} onChange={setDestination} />
        <div className="rounded-md bg-muted p-3 text-sm">
          Recibirás aprox.{" "}
          <strong>
            {fmt(quote.usdcNet)} USDC
          </strong>{" "}
          en Stellar
        </div>
        <QuoteSummary quote={quote} />
      </CardContent>
    </Card>
  );
}
