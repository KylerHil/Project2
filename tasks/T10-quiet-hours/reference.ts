export type EventKind = "meeting" | "deadline" | "birthday";

export interface CalendarEvent {
  id: string;
  kind: EventKind;
  startsAt: number;
  allDay: boolean;
  createdAt: number;
}

export interface ReminderPrefs {
  defaultLeadMinutes: number;
  leadByKind: Partial<Record<EventKind, number>>;
}

const DAY = 1440;
const GRID = 5;
const EVENING_BEFORE = 360;
const MAX_LEAD = 20160;
const QUIET_START = 1320;
const QUIET_END = 420;

function leadFor(kind: EventKind, prefs: ReminderPrefs): number {
  const specific = prefs.leadByKind[kind];
  const lead = specific !== undefined ? specific : prefs.defaultLeadMinutes;
  if (!Number.isInteger(lead) || lead < 0 || lead > MAX_LEAD) {
    throw new RangeError(`invalid lead time for ${kind}: ${lead}`);
  }
  return lead;
}

export function scheduleReminder(event: CalendarEvent, prefs: ReminderPrefs): number {
  const lead = leadFor(event.kind, prefs);
  const start = event.allDay ? event.startsAt - EVENING_BEFORE : event.startsAt - lead;
  const rounded = start - (start % GRID);
  const t = Math.max(rounded, event.createdAt);
  const minuteOfDay = t % DAY;
  const dayStart = t - minuteOfDay;
  if (minuteOfDay >= QUIET_START) return dayStart + DAY + QUIET_END;
  if (minuteOfDay < QUIET_END) return dayStart + QUIET_END;
  return t;
}
