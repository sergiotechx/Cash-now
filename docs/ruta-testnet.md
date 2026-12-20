# Ruta testnet: Celo -> Stellar

## Estado
El mockup simula toda la ruta (`src/lib/bridge/mock.ts`). La ruta real está sin implementar
(`src/lib/bridge/real.ts`) porque falta confirmar un puente que cubra testnet.

## Qué se sabe
- Alfajores ya no se usa; la testnet de Celo vigente es **Celo Sepolia**. Uniswap no la ofrece, así que el swap se simula.
- **Allbridge Core**: la doc de Celo lo lista para Celo Sepolia en una página y solo mainnet en otra.
  No hay confirmación de que enrute a Stellar testnet. Verificar en app.allbridge.io.
- **Circle CCTP**: hay guías de USDC entre Stellar testnet y otras testnets (Arc, Base Sepolia). No hay Celo confirmado.
- **MetaMask**: soporta Stellar nativo solo en mainnet. En testnet se usa Freighter o la dirección G... pegada a mano.

## Pasos para pasar a real
1. Confirmar con Allbridge o Circle una ruta Celo Sepolia -> Stellar testnet. Si no existe, probar directo en mainnet con montos mínimos.
2. Implementar `realProvider.execute` (approve, swap, bridge, settle) y emitir `onUpdate` en cada paso.
3. Verificar que la cuenta Stellar destino tenga trustline a USDC antes de enviar.
4. Poner `NEXT_PUBLIC_BRIDGE=real` y, para mainnet, `NEXT_PUBLIC_NETWORK=mainnet`.
5. Añadir MetaMask como wallet Stellar en mainnet en `StellarDestination`.

## Variables de entorno
| Variable | Valores | Efecto |
|---|---|---|
| `NEXT_PUBLIC_NETWORK` | `testnet` (por defecto), `mainnet` | Red de Celo y Horizon |
| `NEXT_PUBLIC_BRIDGE` | `mock` (por defecto), `real` | Proveedor del puente |
