import { ConnectWallet } from "@/components/ConnectWallet";
import { NetworkGuard } from "@/components/NetworkGuard";
import { SwapForm } from "@/components/SwapForm";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center gap-6 p-6">
      <header className="flex w-full items-center justify-between">
        <h1 className="text-xl font-semibold">Cash-now</h1>
        <ConnectWallet />
      </header>
      <NetworkGuard />
      <SwapForm />
    </main>
  );
}
