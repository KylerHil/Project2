export interface Appointment {
  id: string;
  roomId: string;
  start: number;
  end: number;
  status: "confirmed" | "tentative" | "cancelled";
}

const CLEANING_MINUTES = 10;

export function canBook(existing: readonly Appointment[], candidate: Appointment): boolean {
  if (candidate.end <= candidate.start) return false;
  return existing.every(
    (a) =>
      a.status === "cancelled" ||
      a.id === candidate.id ||
      a.roomId !== candidate.roomId ||
      a.end + CLEANING_MINUTES <= candidate.start ||
      candidate.end + CLEANING_MINUTES <= a.start,
  );
}
