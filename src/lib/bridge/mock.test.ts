import { describe, expect, it } from "vitest";
import { createMockProvider } from "./mock";

describe("proveedor mock", () => {
  it("completa los 4 pasos en orden y avisa cada cambio", async () => {
    const updates: string[] = [];
    const res = await createMockProvider(1).execute(
      { copAmount: 400_000, sender: "0xabc", destination: "G" + "A".repeat(55) },
      (r) => updates.push(r.steps.map((s) => s.status[0]).join("")),
    );
    expect(res.steps.map((s) => s.id)).toEqual(["approve", "swap", "bridge", "settle"]);
    expect(res.steps.every((s) => s.status === "done" && s.txHash)).toBe(true);
    expect(res.usdcNet).toBeGreaterThan(0);
    expect(updates[0]).toBe("appp"); // primer aviso: approve activo
    expect(updates).toHaveLength(8);
  });
});
