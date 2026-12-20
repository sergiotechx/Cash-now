import { createConfig, http } from "wagmi";
import { injected } from "wagmi/connectors";
import { celoChain } from "./chains";

// MetaMask se detecta como conector inyectado (EIP-1193).
export const wagmiConfig = createConfig({
  chains: [celoChain],
  connectors: [injected({ target: "metaMask" })],
  transports: { [celoChain.id]: http() },
  ssr: true,
});
