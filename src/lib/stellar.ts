import { StrKey } from "@stellar/stellar-sdk";

// Una cuenta Stellar válida empieza por G y trae checksum correcto (56 caracteres).
export function isValidStellarAddress(address: string): boolean {
  return StrKey.isValidEd25519PublicKey(address.trim());
}

// Mensaje de error en español para el formulario; null si la dirección es válida.
export function stellarAddressError(address: string): string | null {
  const a = address.trim();
  if (!a) return "Ingresa la dirección Stellar de destino.";
  if (!a.startsWith("G")) return "La dirección Stellar debe empezar por G.";
  if (!isValidStellarAddress(a)) return "La dirección Stellar no es válida, revisa que esté completa.";
  return null;
}
