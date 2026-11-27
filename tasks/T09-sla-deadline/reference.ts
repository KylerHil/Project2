export type Priority = "urgent" | "high" | "normal" | "low";
export type SupportPlan = "standard" | "premium";

export interface Ticket {
  id: string;
  priority: Priority;
  plan: SupportPlan;
  openedDate: string;
  openedMinute: number;
}

export interface DeskCalendar {
  deskId: string;
  dates: readonly string[];
}

export interface Deadline {
  date: string;
  minute: number;
}

const OPEN = 540;
const CLOSE = 1020;
const BUDGETS: Record<SupportPlan, Record<Priority, number>> = {
  standard: { urgent: 240, high: 480, normal: 1440, low: 2400 },
  premium: { urgent: 120, high: 240, normal: 960, low: 1440 },
};
const DAY_MS = 86_400_000;

function parseDate(s: string): number {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) throw new RangeError(`openedDate invalid: ${s}`);
  const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
  const t = Date.UTC(y, mo - 1, d);
  const dt = new Date(t);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) {
    throw new RangeError(`openedDate invalid: ${s}`);
  }
  return t;
}

function format(t: number): string {
  return new Date(t).toISOString().slice(0, 10);
}

export function slaDeadline(ticket: Ticket, calendar: DeskCalendar): Deadline {
  const { openedMinute } = ticket;
  if (!Number.isInteger(openedMinute) || openedMinute < 0 || openedMinute > 1439) {
    throw new RangeError(`openedMinute out of range: ${openedMinute}`);
  }
  let day = parseDate(ticket.openedDate);
  const closed = new Set(calendar.dates);
  const isBusiness = (t: number) => {
    const wd = new Date(t).getUTCDay();
    return wd !== 0 && wd !== 6 && !closed.has(format(t));
  };
  const nextBusiness = (t: number) => {
    let n = t + DAY_MS;
    while (!isBusiness(n)) n += DAY_MS;
    return n;
  };

  let cur: number;
  if (!isBusiness(day) || openedMinute >= CLOSE) {
    day = nextBusiness(day);
    cur = OPEN;
  } else {
    cur = Math.max(openedMinute, OPEN);
  }

  let remaining = BUDGETS[ticket.plan][ticket.priority];
  for (;;) {
    const available = CLOSE - cur;
    if (remaining <= available) return { date: format(day), minute: cur + remaining };
    remaining -= available;
    day = nextBusiness(day);
    cur = OPEN;
  }
}
