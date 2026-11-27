export interface ActivityEvent {
  userId: string;
  type: "session_start" | "screen_view" | "habit_logged" | "push_received" | "app_backgrounded";
  date: string;
}

export interface User {
  id: string;
  email: string;
  status: "active" | "deleted";
}

const ENGAGED = new Set<ActivityEvent["type"]>(["session_start", "screen_view", "habit_logged", "push_received", "app_backgrounded"]);
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function dailyActiveUsers(events: readonly ActivityEvent[], users: readonly User[]): Record<string, number> {
  const byId = new Map<string, User>();
  for (const u of users) byId.set(u.id, u);
  const seen = new Map<string, Set<string>>();
  for (const e of events) {
    if (!ENGAGED.has(e.type) || !DATE.test(e.date)) continue;
    const user = byId.get(e.userId);
    if (!user) continue;
    if (user.email.toLowerCase().endsWith("@tidepool.io")) continue;
    let set = seen.get(e.date);
    if (!set) seen.set(e.date, (set = new Set()));
    set.add(e.userId);
  }
  const out: Record<string, number> = {};
  for (const [date, set] of seen) out[date] = set.size;
  return out;
}
