"use client";

import { isConnected, requestAccess } from "@stellar/freighter-api";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { stellarAddressError } from "@/lib/stellar";

type Props = { value: string; onChange: (address: string) => void };

// Destino Stellar: en testnet se conecta Freighter; siempre se puede pegar la dirección G...
// shortcut: MetaMask nativo para Stellar solo existe en mainnet, se añade al pasar a mainnet.
export function StellarDestination({ value, onChange }: Props) {
  const [freighterError, setFreighterError] = useState<string | null>(null);
  const error = value ? stellarAddressError(value) : null;

  async function connectFreighter() {
    setFreighterError(null);
    const status = await isConnected();
    if (!status.isConnected) {
      setFreighterError("Freighter no está instalado en este navegador.");
      return;
    }
    const res = await requestAccess();
    if (res.error) setFreighterError(String(res.error));
    else onChange(res.address);
  }

  return (
    <div className="flex flex-col gap-2 text-sm">
      <span>Dirección Stellar de destino</span>
      <div className="flex gap-2">
        <Input placeholder="G..." value={value} onChange={(e) => onChange(e.target.value)} />
        <Button type="button" variant="outline" onClick={connectFreighter}>
          Freighter
        </Button>
      </div>
      {(error || freighterError) && <p className="text-xs text-red-600">{error ?? freighterError}</p>}
    </div>
  );
}
