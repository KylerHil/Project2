const SHORT_WORDS = new Set(["a", "an", "the", "and", "but", "or", "for", "nor", "of", "on", "in", "at", "to", "by"]);

function formatPart(part: string): string {
  if (!/^\p{L}/u.test(part)) return part.toLowerCase();
  return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
}

export function toTitleCase(title: string): string {
  const trimmed = title.trim();
  if (trimmed === "") return "";
  const words = trimmed.split(/\s+/);
  const last = words.length - 1;
  return words
    .map((w, i) => (i > 0 && i < last && SHORT_WORDS.has(w.toLowerCase()) ? w.toLowerCase() : w.split("-").map(formatPart).join("-")))
    .join(" ");
}
