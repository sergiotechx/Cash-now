import { getQuote } from "@/lib/quote";
import { STEP_LABELS, type BridgeProvider, type RouteStep, type StepId, type TransferResult } from "./types";

const ORDER: StepId[] = ["approve", "swap", "bridge", "settle"];
const fakeHash = () => "0x" + Math.random().toString(16).slice(2).padEnd(16, "0");

// Simula la ruta paso a paso. stepMs permite acelerar en pruebas.
export function createMockProvider(stepMs = 1500): BridgeProvider {
  return {
    name: "mock",
    async execute(req, onUpdate) {
      const steps: RouteStep[] = ORDER.map((id) => ({ id, label: STEP_LABELS[id], status: "pending" }));
      const result: TransferResult = {
        id: crypto.randomUUID(),
        request: req,
        usdcNet: getQuote(req.copAmount).usdcNet,
        steps,
        createdAt: Date.now(),
      };
      const emit = () => onUpdate({ ...result, steps: steps.map((s) => ({ ...s })) });

      for (const step of steps) {
        step.status = "active";
        emit();
        await new Promise((r) => setTimeout(r, stepMs));
        step.status = "done";
        step.txHash = fakeHash();
        emit();
      }
      return { ...result, steps: steps.map((s) => ({ ...s })) };
    },
  };
}
