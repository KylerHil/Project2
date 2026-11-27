export type Plan = "free" | "pro" | "enterprise";

export interface Customer {
  id: string;
  name: string;
  email: string;
  plan: Plan;
  phone: string | null;
  company: string | null;
  notes: string | null;
}

const REQUIRED = ["id", "name", "email", "plan"] as const;
const OPTIONAL = ["phone", "company", "notes"] as const;
const PLANS: readonly Plan[] = ["free", "pro", "enterprise"];
const EMAIL = /^[^@\s]+@[^@\s]+$/;

type Column = (typeof REQUIRED)[number] | (typeof OPTIONAL)[number];

function positions(header: string[]): Map<Column, number> {
  const known = new Set<string>([...REQUIRED, ...OPTIONAL]);
  const map = new Map<Column, number>();
  header.forEach((h, i) => {
    const name = h.trim().toLowerCase();
    if (known.has(name) && !map.has(name as Column)) map.set(name as Column, i);
  });
  return map;
}

export function parseCustomerRows(rows: string[][], header: string[]): Customer[] {
  const pos = positions(header);
  for (const col of REQUIRED) {
    if (!pos.has(col)) throw new Error(`missing required column: ${col}`);
  }
  const cell = (row: string[], col: Column): string | undefined => {
    const i = pos.get(col);
    return i === undefined ? undefined : (row[i] ?? "").trim();
  };
  const optional = (row: string[], col: Column): string | null => {
    const v = cell(row, col);
    return v === undefined || v === "" ? null : v;
  };

  const seen = new Set<string>();
  const out: Customer[] = [];
  for (const row of rows) {
    if (row.every((c) => c.trim() === "")) continue;
    if (row[0]!.trim().startsWith("#")) continue;
    const id = cell(row, "id")!;
    const name = cell(row, "name")!;
    const email = cell(row, "email")!.toLowerCase();
    const plan = cell(row, "plan")!.toLowerCase();
    if (id === "" || name === "" || email === "" || plan === "") continue;
    if (!EMAIL.test(email)) continue;
    if (!(PLANS as readonly string[]).includes(plan)) continue;
    if (seen.has(id)) continue;
    seen.add(id);
    out.push({
      id,
      name,
      email,
      plan: plan as Plan,
      phone: optional(row, "phone"),
      company: optional(row, "company"),
      notes: optional(row, "notes"),
    });
  }
  return out;
}
