export interface MonthlyRule {
  startDate: string;
  dayOfMonth: number;
  intervalMonths: number;
  endDate: string | null;
  skipDates: readonly string[];
}

const MAX_CANDIDATE_MONTHS = 1200;

function _daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function formatDate(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function occurrenceIn(year: number, month: number, dayOfMonth: number): string {
  const d = new Date(Date.UTC(year, month - 1, dayOfMonth));
  return formatDate(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
}

export function expandMonthly(rule: MonthlyRule, count: number): string[] {
  if (!Number.isInteger(rule.dayOfMonth) || rule.dayOfMonth < 1 || rule.dayOfMonth > 31) {
    throw new RangeError("dayOfMonth must be an integer from 1 to 31");
  }
  if (!Number.isInteger(rule.intervalMonths) || rule.intervalMonths < 1) {
    throw new RangeError("intervalMonths must be an integer of at least 1");
  }
  if (!Number.isInteger(count) || count < 0) throw new RangeError("count must be an integer of at least 0");

  const out: string[] = [];
  if (count === 0) return out;
  const skip = new Set(rule.skipDates);
  const [sy, sm] = rule.startDate.split("-").map(Number);
  const first = sy! * 12 + (sm! - 1);
  for (let k = 0; k < MAX_CANDIDATE_MONTHS; k++) {
    const idx = first + k * rule.intervalMonths;
    const date = occurrenceIn(Math.floor(idx / 12), (idx % 12) + 1, rule.dayOfMonth);
    if (date < rule.startDate) continue;
    if (rule.endDate !== null && date > rule.endDate) break;
    if (skip.has(date)) continue;
    out.push(date);
    if (out.length === count) break;
  }
  return out;
}
