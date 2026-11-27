export interface Shift {
  id: string;
  workerId: string | null;
  start: number;
  end: number;
  role: string;
  status: "scheduled" | "cancelled";
}

export interface Worker {
  id: string;
  roles: readonly string[];
  maxWeeklyMinutes: number;
  unavailable: readonly { start: number; end: number }[];
}

export interface AssignmentCheck {
  ok: boolean;
  reasons: string[];
}

const MINUTES_PER_WEEK = 10080;
const MIN_REST_MINUTES = 660;

interface Range {
  start: number;
  end: number;
}

const overlaps = (a: Range, b: Range) => a.start < b.end && b.start < a.end;
const weekOf = (t: number) => Math.floor(t / MINUTES_PER_WEEK);

export function canAssignShift(worker: Worker, shift: Shift, existingShifts: readonly Shift[]): AssignmentCheck {
  if (shift.end <= shift.start) return { ok: false, reasons: ["INVALID_SHIFT"] };
  const active = existingShifts.filter((s) => s.workerId === worker.id && s.status === "scheduled" && s.id !== shift.id);
  const reasons: string[] = [];
  if (!worker.roles.includes(shift.role)) reasons.push("ROLE_MISMATCH");
  if (active.some((s) => overlaps(s, shift))) reasons.push("OVERLAP");
  if (worker.unavailable.some((p) => overlaps(p, shift))) reasons.push("UNAVAILABLE");
  const week = weekOf(shift.start);
  const total = active.filter((s) => weekOf(s.start) === week).reduce((sum, s) => sum + (s.end - s.start), shift.end - shift.start);
  if (total > worker.maxWeeklyMinutes) reasons.push("WEEKLY_LIMIT");
  const restTooShort = active.some(
    (s) => !overlaps(s, shift) && (s.end <= shift.start ? shift.start - s.end : s.start - shift.end) < MIN_REST_MINUTES,
  );
  if (restTooShort) reasons.push("REST_TOO_SHORT");
  return { ok: reasons.length === 0, reasons };
}
