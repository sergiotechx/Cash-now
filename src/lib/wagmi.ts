import { createConfig, http } from "wagmi";
import { celo, celoSepolia } from "wagmi/chains";
import { injected } from "wagmi/connectors";

// MetaMask se detecta como conector inyectado (EIP-1193).
// Ambas redes quedan registradas; la activa la decide NETWORK en chains.ts.
export const wagmiConfig = createConfig({
  chains: [celoSepolia, celo],
  connectors: [injected({ target: "metaMask" })],
  transports: { [celoSepolia.id]: http(), [celo.id]: http() },
  ssr: true,
});
