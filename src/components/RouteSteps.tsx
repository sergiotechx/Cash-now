import type { RouteStep, StepStatus } from "@/lib/bridge/types";

const ICON: Record<StepStatus, string> = { pending: "○", active: "◔", done: "●", error: "✕" };
const COLOR: Record<StepStatus, string> = {
  pending: "text-muted-foreground",
  active: "text-blue-600 animate-pulse",
  done: "text-green-600",
  error: "text-red-600",
};

export function RouteSteps({ steps }: { steps: RouteStep[] }) {
  return (
    <ol className="flex flex-col gap-2 text-sm" aria-label="Pasos de la transferencia">
      {steps.map((s) => (
        <li key={s.id} className={`flex items-center gap-2 ${COLOR[s.status]}`}>
          <span aria-hidden>{ICON[s.status]}</span>
          <span>{s.label}</span>
          {s.txHash && <code className="ml-auto text-xs">{s.txHash.slice(0, 10)}…</code>}
        </li>
      ))}
    </ol>
  );
}
