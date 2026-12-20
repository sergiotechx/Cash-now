import type { TransferResult } from "@/lib/bridge/types";

export function History({ items }: { items: TransferResult[] }) {
  if (items.length === 0) return null;
  return (
    <section className="w-full max-w-md">
      <h2 className="mb-2 text-sm font-medium">Historial</h2>
      <ul className="flex flex-col gap-2 text-sm">
        {items.map((t) => {
          const done = t.steps.every((s) => s.status === "done");
          return (
            <li key={t.id} className="flex justify-between rounded-md border p-2">
              <span>
                {t.request.copAmount.toLocaleString("es-CO")} COP → {t.usdcNet.toFixed(2)} USDC
              </span>
              <span className={done ? "text-green-600" : "text-muted-foreground"}>
                {done ? "Completado" : "En curso"}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
