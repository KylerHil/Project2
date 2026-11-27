export type LeaveType = "annual" | "sick" | "unpaid" | "parental";

export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  halfDay: boolean;
  submittedOn: string;
}

export interface LeavePolicy {
  allowedTypes: readonly LeaveType[];
  minNoticeDays: number;
  payrollLockedThrough: string | null;
}

export interface LeaveError {
  code: string;
  message: string;
}

function dayNumber(date: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1) return null;
  const daysInMonth = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  if (d > daysInMonth) return null;
  return Date.UTC(y, mo - 1, d) / 86_400_000;
}

export function validateLeaveRequest(req: LeaveRequest, policy: LeavePolicy): LeaveError[] {
  const start = dayNumber(req.startDate);
  const end = dayNumber(req.endDate);
  const submitted = dayNumber(req.submittedOn);
  if (start === null || end === null || submitted === null) {
    return [{ code: "INVALID_DATE", message: "a date is not valid" }];
  }
  if (end < start) return [{ code: "END_BEFORE_START", message: "endDate is before startDate" }];

  const errors: LeaveError[] = [];
  if (!policy.allowedTypes.includes(req.type)) {
    errors.push({ code: "TYPE_NOT_ALLOWED", message: `${req.type} leave cannot be requested on this contract` });
  }
  if ((req.type === "annual" || req.type === "unpaid") && start - submitted < policy.minNoticeDays) {
    errors.push({ code: "INSUFFICIENT_NOTICE", message: "not enough notice" });
  }
  if (req.halfDay && req.startDate !== req.endDate) {
    errors.push({ code: "HALF_DAY_MULTI_DAY", message: "half days must start and end on the same date" });
  }
  if (policy.payrollLockedThrough !== null && req.startDate <= policy.payrollLockedThrough) {
    errors.push({ code: "PERIOD_LOCKED", message: "this period has already been paid; please contact payroll" });
  }
  if (req.startDate.slice(0, 4) !== req.endDate.slice(0, 4)) {
    errors.push({ code: "CROSSES_YEAR", message: "please split the request at 31 December" });
  }
  if (end - start + 1 > 14) {
    errors.push({ code: "SPAN_TOO_LONG", message: "a request may cover at most 14 days" });
  }
  return errors;
}
