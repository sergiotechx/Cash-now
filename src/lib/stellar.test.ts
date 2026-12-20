import { describe, expect, it } from "vitest";
import { Keypair } from "@stellar/stellar-sdk";
import { isValidStellarAddress, stellarAddressError } from "./stellar";

const valid = Keypair.random().publicKey();

describe("dirección Stellar", () => {
  it("acepta una clave pública válida", () => {
    expect(isValidStellarAddress(valid)).toBe(true);
    expect(stellarAddressError(` ${valid} `)).toBeNull();
  });

  it("rechaza vacío, prefijo incorrecto y checksum roto", () => {
    expect(stellarAddressError("")).toMatch(/Ingresa/);
    expect(stellarAddressError("0x8a567e2ae79ca692bd748ab832081c45de4041ea")).toMatch(/empezar por G/);
    const broken = valid.slice(0, -1) + (valid.endsWith("A") ? "B" : "A");
    expect(stellarAddressError(broken)).toMatch(/no es válida/);
  });
});
