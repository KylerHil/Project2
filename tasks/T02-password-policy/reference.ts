type PasswordError =
  | "TOO_SHORT"
  | "TOO_LONG"
  | "EDGE_WHITESPACE"
  | "NO_LETTER"
  | "NO_DIGIT"
  | "NO_SYMBOL"
  | "REPEATED_CHARACTERS"
  | "CONTAINS_USERNAME"
  | "CONTAINS_EMAIL"
  | "COMMON_PASSWORD";

export interface PasswordContext {
  username: string;
  email: string;
  role: "member" | "admin";
}

const COMMON = new Set([
  "password", "password1", "password123", "qwerty123", "qwertyuiop", "letmein",
  "welcome1", "welcome123", "iloveyou", "admin123", "changeme", "ledgerly",
  "ledgerly2024", "summer2024", "123456789", "1q2w3e4r5t",
]);

function hasRun(chars: readonly string[]): boolean {
  for (let i = 0; i + 2 < chars.length; i++) {
    if (chars[i] === chars[i + 1] && chars[i] === chars[i + 2]) return true;
  }
  return false;
}

function containsPart(lower: string, part: string): boolean {
  return Array.from(part).length >= 3 && lower.includes(part.toLowerCase());
}

export function checkPassword(password: string, context: PasswordContext): string[] {
  const errors = new Set<PasswordError>();
  const chars = Array.from(password);
  const min = context.role === "admin" ? 14 : 10;
  if (chars.length < min) errors.add("TOO_SHORT");
  if (chars.length > 128) errors.add("TOO_LONG");
  if (/^\s|\s$/u.test(password)) errors.add("EDGE_WHITESPACE");
  if (!/\p{L}/u.test(password)) errors.add("NO_LETTER");
  if (!/[0-9]/.test(password)) errors.add("NO_DIGIT");
  if (context.role === "admin" && !chars.some((c) => !/[\p{L}0-9\s]/u.test(c))) errors.add("NO_SYMBOL");
  if (hasRun(chars)) errors.add("REPEATED_CHARACTERS");
  const lower = password.toLowerCase();
  if (containsPart(lower, context.username)) errors.add("CONTAINS_USERNAME");
  const at = context.email.indexOf("@");
  if (containsPart(lower, at >= 0 ? context.email.slice(0, at) : context.email)) errors.add("CONTAINS_EMAIL");
  if (COMMON.has(lower)) errors.add("COMMON_PASSWORD");
  return [...errors].sort();
}
