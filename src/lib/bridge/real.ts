import type { BridgeProvider } from "./types";

// Esqueleto del proveedor real. Ruta objetivo:
//   1. approve: autorizar COPm al router de Uniswap en Celo (wagmi writeContract).
//   2. swap: COPm -> USDC en Celo (Uniswap Trading API o router v3).
//   3. bridge: USDC Celo -> Stellar con Allbridge Core SDK, o Circle CCTP si soporta Celo.
//   4. settle: esperar el abono en Stellar (Horizon, STELLAR_HORIZON en chains.ts) y que
//      la cuenta destino tenga trustline a USDC.
// Pendiente de verificar: ruta soportada en testnet (Celo Sepolia -> Stellar testnet). Hoy solo mainnet está documentada.
export const realProvider: BridgeProvider = {
  name: "real",
  async execute() {
    // shortcut: sin implementar, se completa tras confirmar la ruta de testnet con Allbridge/Circle.
    throw new Error("El puente real todavía no está disponible. Usa el modo de prueba.");
  },
};
