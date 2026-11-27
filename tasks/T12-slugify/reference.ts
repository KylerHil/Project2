const COMBINING_MARKS = /[\u0300-\u036f]/g;
const APOSTROPHES = /['\u2019]/g;
const AMPERSANDS = /&/g;
const SEPARATOR_RUNS = /[^a-z0-9]+/g;
const EDGE_HYPHENS = /^-+|-+$/g;
const FALLBACK = "untitled";
const MAX_LENGTH = 60;

function shorten(slug: string): string {
  if (slug.length <= MAX_LENGTH) return slug;
  const cut = slug.lastIndexOf("-", MAX_LENGTH);
  return cut > 0 ? slug.slice(0, cut) : slug.slice(0, MAX_LENGTH);
}

export function slugify(title: string): string {
  const folded = title.normalize("NFKD").replace(COMBINING_MARKS, "").toLowerCase();
  const slug = folded
    .replace(APOSTROPHES, "")
    .replace(AMPERSANDS, " and ")
    .replace(SEPARATOR_RUNS, "-")
    .replace(EDGE_HYPHENS, "");
  if (slug === "") return FALLBACK;
  return shorten(slug);
}
