import { ConnectWallet } from "@/components/ConnectWallet";
import { NetworkGuard } from "@/components/NetworkGuard";
import { SwapForm } from "@/components/SwapForm";
import { NETWORK } from "@/lib/chains";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center gap-6 p-6">
      <header className="flex w-full items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Cash-now</h1>
          <p className="text-sm text-muted-foreground">
            Convierte tus pesos digitales en dólares USDC y retíralos por Stellar.
          </p>
        </div>
        <ConnectWallet />
      </header>
      {NETWORK === "testnet" && (
        <p className="w-full rounded-md bg-amber-50 p-2 text-center text-xs text-amber-900">
          Modo de prueba: las operaciones son simuladas y no mueven dinero real.
        </p>
      )}
      <NetworkGuard />
      <SwapForm />
      <ol className="w-full max-w-md list-decimal pl-5 text-sm text-muted-foreground">
        <li>Conecta tu wallet MetaMask.</li>
        <li>Escribe cuántos pesos quieres enviar.</li>
        <li>Pega tu dirección Stellar o conéctala con Freighter.</li>
        <li>Revisa lo que recibirás y confirma.</li>
      </ol>
    </main>
  );
}
