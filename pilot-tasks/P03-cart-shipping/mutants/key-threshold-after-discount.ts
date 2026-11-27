export interface CartLine {
  sku: string;
  unitPriceCents: number;
  quantity: number;
}

export interface DiscountCode {
  code: string;
  kind: "percent" | "fixed";
  amount: number;
}

export interface Cart {
  lines: readonly CartLine[];
  discountCodes: readonly DiscountCode[];
  shippingMethod: "standard" | "express";
}

export interface CartTotal {
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  totalCents: number;
}

const STANDARD_RATE_CENTS = 599;
const EXPRESS_RATE_CENTS = 1499;
const FREE_SHIPPING_THRESHOLD_CENTS = 5000;

export function cartTotal(cart: Cart): CartTotal {
  let subtotalCents = 0;
  let hasItems = false;
  for (const line of cart.lines) {
    subtotalCents += line.unitPriceCents * line.quantity;
    if (line.quantity > 0) hasItems = true;
  }
  const seen = new Set<string>();
  let raw = 0;
  for (const code of cart.discountCodes) {
    const key = code.code.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    raw += code.kind === "percent" ? Math.round((subtotalCents * code.amount) / 100) : code.amount;
  }
  const discountCents = Math.min(raw, subtotalCents);
  let shippingCents = 0;
  if (hasItems) {
    if (cart.shippingMethod === "express") shippingCents = EXPRESS_RATE_CENTS;
    else shippingCents = (subtotalCents - discountCents) >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : STANDARD_RATE_CENTS;
  }
  return { subtotalCents, discountCents, shippingCents, totalCents: subtotalCents - discountCents + shippingCents };
}
