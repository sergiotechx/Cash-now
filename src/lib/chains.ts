import { celo, celoSepolia } from "viem/chains";

// Red de operación: testnet por defecto, mainnet con NEXT_PUBLIC_NETWORK=mainnet.
export const NETWORK = process.env.NEXT_PUBLIC_NETWORK === "mainnet" ? "mainnet" : "testnet";
export const celoChain = NETWORK === "mainnet" ? celo : celoSepolia;

// COPm (peso colombiano en Celo). Dirección de mainnet; en testnet el swap es simulado.
export const COPM_ADDRESS = "0x8a567e2ae79ca692bd748ab832081c45de4041ea" as const;

export const TOKENS = {
  COPm: { symbol: "COPm", decimals: 18, chain: "Celo" },
  USDC: { symbol: "USDC", decimals: 7, chain: "Stellar" },
} as const;

// Horizon según red, para fase real.
export const STELLAR_HORIZON =
  NETWORK === "mainnet" ? "https://horizon.stellar.org" : "https://horizon-testnet.stellar.org";
