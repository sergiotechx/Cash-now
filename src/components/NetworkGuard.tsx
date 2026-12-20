"use client";

import { useAccount, useSwitchChain } from "wagmi";
import { celoChain } from "@/lib/chains";
import { Button } from "@/components/ui/button";

// Avisa y ofrece cambiar a la red de Celo configurada si MetaMask está en otra.
export function NetworkGuard() {
  const { isConnected, chainId } = useAccount();
  const { switchChain, isPending, error } = useSwitchChain();

  if (!isConnected || chainId === celoChain.id) return null;

  return (
    <div className="flex items-center gap-3 rounded-md border border-amber-400 bg-amber-50 p-3 text-sm">
      <span>Estás en otra red. Cambia a {celoChain.name} para continuar.</span>
      <Button size="sm" disabled={isPending} onClick={() => switchChain({ chainId: celoChain.id })}>
        {isPending ? "Cambiando…" : `Cambiar a ${celoChain.name}`}
      </Button>
      {error && <span className="text-xs text-red-600">{error.message}</span>}
    </div>
  );
}
