export type MovementStatus = "posted" | "voided";

export interface Receipt {
  id: string;
  kind: "receipt";
  date: string;
  status: MovementStatus;
  warehouse: string;
  sku: string;
  quantity: number;
}

export interface Shipment {
  id: string;
  kind: "shipment";
  date: string;
  status: MovementStatus;
  warehouse: string;
  sku: string;
  quantity: number;
}

export interface Transfer {
  id: string;
  kind: "transfer";
  date: string;
  status: MovementStatus;
  from: string;
  to: string;
  sku: string;
  quantity: number;
}

export interface CustomerReturn {
  id: string;
  kind: "return";
  date: string;
  status: MovementStatus;
  warehouse: string;
  sku: string;
  quantity: number;
  condition: "resellable" | "damaged";
}

export type Movement = Receipt | Shipment | Transfer | CustomerReturn;

const normalizeSku = (sku: string): string => sku.trim().toUpperCase();

const counts = (m: Movement): boolean =>
  m.status === "posted" && Number.isInteger(m.quantity) && m.quantity > 0;

export function stockLevels(movements: readonly Movement[]): Record<string, Record<string, number>> {
  const totals = new Map<string, Map<string, number>>();
  const add = (warehouse: string, sku: string, delta: number): void => {
    let bySku = totals.get(warehouse);
    if (!bySku) {
      bySku = new Map();
      totals.set(warehouse, bySku);
    }
    bySku.set(sku, (bySku.get(sku) ?? 0) + delta);
  };
  for (const m of movements) {
    if (!counts(m)) continue;
    const sku = normalizeSku(m.sku);
    switch (m.kind) {
      case "receipt":
        add(m.warehouse, sku, m.quantity);
        break;
      case "shipment":
        add(m.warehouse, sku, -m.quantity);
        break;
      case "transfer":
        if (m.from === m.to) break;
        add(m.from, sku, -m.quantity);
        add(m.to, sku, m.quantity);
        break;
      case "return":
        if (m.condition === "resellable") add(m.warehouse, sku, m.quantity);
        break;
    }
  }
  const out: Record<string, Record<string, number>> = {};
  for (const [warehouse, bySku] of totals) {
    const entries: Record<string, number> = {};
    let any = false;
    for (const [sku, qty] of bySku) {
      if (qty !== 0) {
        entries[sku] = qty;
        any = true;
      }
    }
    if (any) out[warehouse] = entries;
  }
  return out;
}
