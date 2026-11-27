export interface Appointment {
  id: string;
  roomId: string;
  start: number;
  end: number;
  status: "confirmed" | "tentative" | "cancelled";
}

export function canBook(existing: readonly Appointment[], candidate: Appointment): boolean {
  if (candidate.end <= candidate.start) return false;
  return existing.every(
    (a) =>
      a.id === candidate.id ||
      a.roomId !== candidate.roomId ||
      a.end + 10 <= candidate.start ||
      candidate.end + 10 <= a.start,
  );
}
