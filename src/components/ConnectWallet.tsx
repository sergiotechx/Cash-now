"use client";

import { useAccount, useConnect, useDisconnect } from "wagmi";
import { Button } from "@/components/ui/button";

const short = (a: string) => `${a.slice(0, 6)}…${a.slice(-4)}`;

export function ConnectWallet() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending, error } = useConnect();
  const { disconnect } = useDisconnect();

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-3">
        <span className="font-mono text-sm">{short(address)}</span>
        <Button variant="outline" size="sm" onClick={() => disconnect()}>
          Desconectar
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <Button disabled={isPending} onClick={() => connect({ connector: connectors[0] })}>
        {isPending ? "Conectando…" : "Conectar MetaMask"}
      </Button>
      {error && <p className="text-xs text-red-600">No se pudo conectar: {error.message}</p>}
    </div>
  );
}
