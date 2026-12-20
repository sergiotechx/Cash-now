// Cotización simulada COP -> USDC. Tasa fija de mockup; la real vendrá de Uniswap/oráculo.
export const COP_PER_USD = 4000;
export const SWAP_FEE = 0.003; // 0.3 % del swap
export const BRIDGE_FEE_USDC = 0.5; // comisión fija del puente

export type Quote = {
  copAmount: number;
  usdcGross: number;
  swapFee: number;
  bridgeFee: number;
  usdcNet: number;
};

const round = (n: number, d = 2) => Math.round(n * 10 ** d) / 10 ** d;

export function getQuote(copAmount: number): Quote {
  if (!Number.isFinite(copAmount) || copAmount <= 0) {
    return { copAmount: 0, usdcGross: 0, swapFee: 0, bridgeFee: 0, usdcNet: 0 };
  }
  const usdcGross = copAmount / COP_PER_USD;
  const swapFee = usdcGross * SWAP_FEE;
  // Si el monto no cubre las comisiones, el neto es 0 (nunca negativo).
  const usdcNet = Math.max(0, usdcGross - swapFee - BRIDGE_FEE_USDC);
  return {
    copAmount,
    usdcGross: round(usdcGross),
    swapFee: round(swapFee, 4),
    bridgeFee: BRIDGE_FEE_USDC,
    usdcNet: round(usdcNet),
  };
}
