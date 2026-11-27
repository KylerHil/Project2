export type UsernameCode =
  | "OK"
  | "TOO_SHORT"
  | "TOO_LONG"
  | "INVALID_CHARACTERS"
  | "INVALID_START"
  | "INVALID_END"
  | "CONSECUTIVE_SEPARATORS"
  | "RESERVED"
  | "TAKEN";

export interface UsernameResult {
  available: boolean;
  code: UsernameCode;
}

const RESERVED = new Set([
  "admin", "administrator", "root", "system", "support", "help", "staff",
  "moderator", "mod", "fernpost", "api", "www", "null", "undefined",
]);

const result = (code: UsernameCode): UsernameResult => ({ available: code === "OK", code });
const matchKey = (s: string): string => s.toLowerCase().replace(/\./g, "");

export function checkUsername(name: string, taken: readonly string[]): UsernameResult {
  if (name.length < 3) return result("TOO_SHORT");
  if (name.length > 20) return result("TOO_LONG");
  if (!/^[A-Za-z0-9._-]+$/.test(name)) return result("INVALID_CHARACTERS");
  if (!/^[A-Za-z]/.test(name)) return result("INVALID_START");
  if (!/[A-Za-z0-9]$/.test(name)) return result("INVALID_END");
  if (/[._-]{2}/.test(name)) return result("CONSECUTIVE_SEPARATORS");
  if (RESERVED.has(name.toLowerCase())) return result("RESERVED");
  const key = matchKey(name);
  if (taken.some((t) => matchKey(t) === key)) return result("TAKEN");
  return result("OK");
}
