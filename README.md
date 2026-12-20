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

## Cómo correrlo
```bash
npm install --legacy-peer-deps   # vitest 5 aún declara peers estrictos de vite
npm run dev                      # http://localhost:3000
npm test                         # pruebas unitarias (Vitest)
npm run build                    # build de producción
```

## Demo del mockup (testnet)
1. Abre la app con MetaMask instalado y conecta tu cuenta; si estás en otra red, usa el aviso para cambiar a Celo Sepolia.
2. Escribe un monto en pesos (por ejemplo 100000).
3. Pega una dirección Stellar `G...` o conéctala con Freighter.
4. Revisa el resumen de comisiones y pulsa **Enviar**: se simulan los 4 pasos y queda en el historial.

## Variables de entorno
`NEXT_PUBLIC_NETWORK` (`testnet` | `mainnet`) y `NEXT_PUBLIC_BRIDGE` (`mock` | `real`).
Ver [docs/ruta-testnet.md](docs/ruta-testnet.md) para los pasos que faltan para hacerlo real.

## Despliegue
Compatible con Vercel: importar el repo, sin variables para el modo de prueba.
