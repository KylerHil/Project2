export interface InvoiceLine {
  sku: string;
  quantity: number;
  unitPriceCents: number;
  taxCode: string;
}

export interface InvoiceTotals {
  subtotalCents: number;
  taxCents: number;
  totalCents: number;
  taxByCode: Record<string, number>;
}

function taxOf(netCents: number, rateBp: number): number {
  return Math.floor((netCents * rateBp + 5000) / 10000);
}

function rateFor(code: string, taxRates: Readonly<Record<string, number>>): number {
  if (!Object.hasOwn(taxRates, code)) throw new Error(`unknown tax code "${code}"`);
  const rateBp = taxRates[code] as number;
  if (!Number.isInteger(rateBp) || rateBp < 0 || rateBp > 10000) throw new RangeError(`invalid rate for tax code "${code}"`);
  return rateBp;
}

export function invoiceTotals(lines: readonly InvoiceLine[], taxRates: Readonly<Record<string, number>>): InvoiceTotals {
  let subtotalCents = 0;
  const taxByCode: Record<string, number> = {};
  const netByCode: Record<string, number> = {};
  for (const line of lines) {
    if (!Number.isInteger(line.quantity) || line.quantity < 1) throw new RangeError(`invalid quantity on line ${line.sku}`);
    if (!Number.isInteger(line.unitPriceCents) || line.unitPriceCents < 0) throw new RangeError(`invalid unit price on line ${line.sku}`);
    const rateBp = rateFor(line.taxCode, taxRates);
    const netCents = line.quantity * line.unitPriceCents;
    subtotalCents += netCents;
    taxByCode[line.taxCode] = (taxByCode[line.taxCode] ?? 0) + 0;
    netByCode[line.taxCode] = (netByCode[line.taxCode] ?? 0) + netCents;
  }
  for (const code of Object.keys(netByCode)) taxByCode[code] = taxOf(netByCode[code] as number, taxRates[code] as number);
  let taxCents = 0;
  for (const code of Object.keys(taxByCode)) taxCents += taxByCode[code] as number;
  return { subtotalCents, taxCents, totalCents: subtotalCents + taxCents, taxByCode };
}
