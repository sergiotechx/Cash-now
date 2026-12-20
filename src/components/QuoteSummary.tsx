import { COP_PER_USD, type Quote } from "@/lib/quote";

const usdc = (n: number, d = 2) =>
  `${n.toLocaleString("es-CO", { minimumFractionDigits: d, maximumFractionDigits: d })} USDC`;

export function QuoteSummary({ quote }: { quote: Quote }) {
  if (quote.copAmount <= 0) return null;
  const rows: [string, string][] = [
    ["Tasa estimada", `1 USDC = ${COP_PER_USD.toLocaleString("es-CO")} COP`],
    ["Equivalente bruto", usdc(quote.usdcGross)],
    ["Comisión del swap (0,3 %)", `− ${usdc(quote.swapFee, 4)}`],
    ["Comisión del puente", `− ${usdc(quote.bridgeFee)}`],
  ];
  return (
    <dl className="flex flex-col gap-1 rounded-md border p-3 text-sm">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between">
          <dt className="text-muted-foreground">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
      <div className="flex justify-between border-t pt-1 font-medium">
        <dt>Recibes</dt>
        <dd>{usdc(quote.usdcNet)}</dd>
      </div>
      <p className="pt-1 text-xs text-muted-foreground">Valores simulados del mockup, no son una oferta real.</p>
    </dl>
  );
}
