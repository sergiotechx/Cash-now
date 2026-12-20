# Cash-now

Mockup funcional de una plataforma para mover fondos de **Celo (COPm, peso colombiano)**
hacia **USDC en Stellar**, pensada para la comunidad de las Amapolas.

## Alcance actual
- Conectar MetaMask en Celo Sepolia (testnet).
- Cotizar COP -> USDC con tasa y comisión simuladas.
- Indicar una dirección Stellar de destino (Freighter en testnet, MetaMask en mainnet).
- Simular la ruta swap + puente paso a paso, con historial local.

## Fuera de alcance (por ahora)
- Swap real en Uniswap y puente real (Allbridge / Circle CCTP): quedan detrás de la
  interfaz `BridgeProvider`, con una implementación `mock` ahora y `real` después.

## Stack
Next.js, TypeScript, Tailwind, shadcn/ui, wagmi + viem, Stellar SDK, Vitest.

## Token de origen
COPm en Celo: `0x8a567e2ae79ca692bd748ab832081c45de4041ea`
