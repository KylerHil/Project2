export type ServiceLevel = "express" | "standard" | "economy";

export interface Order {
  id: string;
  orderDate: string;
  orderMinute: number;
  serviceLevel: ServiceLevel;
  zone: 1 | 2 | 3;
  giftWrap: boolean;
  holidays: readonly string[];
}

const DAY_MS = 86_400_000;
const TRANSIT: Record<ServiceLevel, readonly [number, number, number]> = {
  express: [1, 1, 1],
  standard: [2, 3, 4],
  economy: [4, 6, 8],
};

function toDay(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  return Date.UTC(y!, m! - 1, d!) / DAY_MS;
}

function fromDay(day: number): string {
  const dt = new Date(day * DAY_MS);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${dt.getUTCFullYear()}-${p(dt.getUTCMonth() + 1)}-${p(dt.getUTCDate())}`;
}

export function estimateDelivery(order: Order): string {
  const holidays = new Set(order.holidays);
  const isBusiness = (day: number) => {
    const wd = new Date(day * DAY_MS).getUTCDay();
    return wd !== 0 && wd !== 6 && !holidays.has(fromDay(day));
  };
  const onOrAfter = (day: number) => {
    while (!isBusiness(day)) day++;
    return day;
  };
  const after = (day: number) => onOrAfter(day + 1);

  let placed = toDay(order.orderDate);
  if (order.orderMinute >= 900) placed = after(placed);
  const processing = onOrAfter(placed);
  let day = order.giftWrap ? after(processing) : processing;
  const transit = TRANSIT[order.serviceLevel][order.zone - 1]!;
  for (let i = 0; i < transit; i++) day = after(day);
  return fromDay(day);
}
