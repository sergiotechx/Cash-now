// Contrato común: el mockup y la versión real implementan lo mismo.
export type StepId = "approve" | "swap" | "bridge" | "settle";

export type StepStatus = "pending" | "active" | "done" | "error";

export type RouteStep = {
  id: StepId;
  label: string;
  status: StepStatus;
  txHash?: string;
};

export type TransferRequest = {
  copAmount: number;
  sender: string; // dirección EVM (Celo)
  destination: string; // dirección Stellar G...
};

export type TransferResult = {
  id: string;
  request: TransferRequest;
  usdcNet: number;
  steps: RouteStep[];
  createdAt: number;
};

export interface BridgeProvider {
  readonly name: "mock" | "real";
  // Ejecuta la ruta y avisa cada vez que cambia el estado de un paso.
  execute(req: TransferRequest, onUpdate: (r: TransferResult) => void): Promise<TransferResult>;
}

export const STEP_LABELS: Record<StepId, string> = {
  approve: "Autorizar COPm en Celo",
  swap: "Cambiar COPm por USDC",
  bridge: "Enviar USDC por el puente",
  settle: "Recibir USDC en Stellar",
};
