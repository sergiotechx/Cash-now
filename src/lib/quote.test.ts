import { describe, expect, it } from "vitest";
import { BRIDGE_FEE_USDC, COP_PER_USD, getQuote } from "./quote";

describe("getQuote", () => {
  it("convierte pesos a USDC y descuenta comisiones", () => {
    const q = getQuote(400_000);
    expect(q.usdcGross).toBe(100);
    expect(q.swapFee).toBe(0.3);
    expect(q.usdcNet).toBe(Math.round((100 - 0.3 - BRIDGE_FEE_USDC) * 100) / 100);
  });

  it("devuelve ceros con montos inválidos", () => {
    for (const bad of [0, -5, NaN, Infinity]) {
      expect(getQuote(bad).usdcNet).toBe(0);
    }
  });

  it("nunca devuelve neto negativo si no alcanza para la comisión", () => {
    expect(getQuote(COP_PER_USD * 0.1).usdcNet).toBe(0);
  });
});
