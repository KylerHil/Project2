function formatPart(part: string): string {
  const letters = part.match(/\p{L}/gu) ?? [];
  if (letters.length >= 2 && !/\p{Ll}/u.test(part)) return part;
  if (!/^\p{L}/u.test(part)) return part.toLowerCase();
  return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
}

export function toTitleCase(title: string): string {
  const trimmed = title.trim();
  if (trimmed === "") return "";
  return trimmed
    .split(/\s+/)
    .map((w) => w.split("-").map(formatPart).join("-"))
    .join(" ");
}
