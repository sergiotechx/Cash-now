import { beforeEach, describe, expect, it, vi } from "vitest";
import { Keypair } from "@stellar/stellar-sdk";
import { createMockProvider } from "./bridge/mock";
import { loadHistory, saveTransfer } from "./history";
import { getQuote } from "./quote";
import { stellarAddressError } from "./stellar";

// localStorage mínimo para el entorno node de las pruebas.
beforeEach(() => {
  const store = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
  });
});

describe("flujo completo del mockup", () => {
  it("cotiza, valida destino, ejecuta y deja un solo registro en el historial", async () => {
    const destination = Keypair.random().publicKey();
    expect(stellarAddressError(destination)).toBeNull();
    expect(getQuote(200_000).usdcNet).toBeGreaterThan(0);

    const provider = createMockProvider(1);
    await provider.execute({ copAmount: 200_000, sender: "0xabc", destination }, (t) => saveTransfer(t));

    const history = loadHistory();
    expect(history).toHaveLength(1); // las 8 actualizaciones reemplazan por id
    expect(history[0].steps.every((s) => s.status === "done")).toBe(true);
    expect(history[0].request.destination).toBe(destination);
  });

  it("ignora un historial corrupto sin lanzar error", () => {
    localStorage.setItem("cash-now:history", "{no es json");
    expect(loadHistory()).toEqual([]);
  });
});
