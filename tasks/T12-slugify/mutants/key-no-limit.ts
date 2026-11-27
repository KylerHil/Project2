const COMBINING_MARKS = /[\u0300-\u036f]/g;
const APOSTROPHES = /['\u2019]/g;
const AMPERSANDS = /&/g;
const SEPARATOR_RUNS = /[^a-z0-9]+/g;
const EDGE_HYPHENS = /^-+|-+$/g;
const FALLBACK = "untitled";

export function slugify(title: string): string {
  const folded = title.normalize("NFKD").replace(COMBINING_MARKS, "").toLowerCase();
  const slug = folded
    .replace(APOSTROPHES, "")
    .replace(AMPERSANDS, " and ")
    .replace(SEPARATOR_RUNS, "-")
    .replace(EDGE_HYPHENS, "");
  if (slug === "") return FALLBACK;
  return slug;
}
