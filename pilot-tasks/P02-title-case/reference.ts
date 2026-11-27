const SHORT_WORDS = new Set(["a", "an", "the", "and", "but", "or", "for", "nor", "of", "on", "in", "at", "to", "by"]);

function formatPart(part: string): string {
  const letters = part.match(/\p{L}/gu) ?? [];
  const isAcronym = letters.length >= 2 && !/\p{Ll}/u.test(part);
  if (isAcronym) return part;
  const lower = part.toLowerCase();
  if (!/^\p{L}/u.test(part)) return lower;
  const first = part.charAt(0);
  return first.toUpperCase() + part.slice(1).toLowerCase();
}

function formatWord(word: string): string {
  return word.split("-").map(formatPart).join("-");
}

export function toTitleCase(title: string): string {
  const trimmed = title.trim();
  if (trimmed === "") return "";
  const words = trimmed.split(/\s+/);
  const last = words.length - 1;
  return words
    .map((w, i) => (i > 0 && i < last && SHORT_WORDS.has(w.toLowerCase()) ? w.toLowerCase() : formatWord(w)))
    .join(" ");
}
