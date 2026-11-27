interface CountryRow {
  readonly callingCode: string;
  readonly trunkPrefix: string;
  readonly minLength: number;
  readonly maxLength: number;
}

const COUNTRIES: Readonly<Record<string, CountryRow>> = {
  US: { callingCode: "1", trunkPrefix: "1", minLength: 10, maxLength: 10 },
  CA: { callingCode: "1", trunkPrefix: "1", minLength: 10, maxLength: 10 },
  GB: { callingCode: "44", trunkPrefix: "0", minLength: 10, maxLength: 10 },
  DE: { callingCode: "49", trunkPrefix: "0", minLength: 7, maxLength: 11 },
  AU: { callingCode: "61", trunkPrefix: "0", minLength: 9, maxLength: 9 },
};

const SEPARATORS = new Set([" ", "\t", "-", ".", "/", "(", ")"]);

function clean(raw: string): string | null {
  let out = "";
  for (const ch of raw.trim()) if (!SEPARATORS.has(ch)) out += ch;
  return /^\+?[0-9]+$/.test(out) ? out : null;
}

function valid(row: CountryRow, nsn: string): boolean {
  if (nsn.length < row.minLength || nsn.length > row.maxLength) return false;
  if (nsn.startsWith("0")) return false;
  if (row.callingCode === "1" && nsn.startsWith("1")) return false;
  return true;
}

function international(digits: string): string | null {
  for (const row of Object.values(COUNTRIES)) {
    if (digits.startsWith(row.callingCode)) {
      const nsn = digits.slice(row.callingCode.length);
      return valid(row, nsn) ? "+" + row.callingCode + nsn : null;
    }
  }
  return null;
}

export function normalizePhone(raw: string, defaultCountry: string): string | null {
  const row = COUNTRIES[defaultCountry.trim().toUpperCase()];
  if (!row) return null;
  const s = clean(raw);
  if (s === null) return null;
  if (s.startsWith("+")) return international(s.slice(1));
  if (s.startsWith("00")) return international(s.slice(2));
  const nsn = s.startsWith(row.trunkPrefix) ? s.slice(1) : s;
  return valid(row, nsn) ? "+" + row.callingCode + nsn : null;
}
