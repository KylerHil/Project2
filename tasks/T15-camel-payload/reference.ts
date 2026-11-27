function convertKey(key: string): string {
  let i = 0;
  while (i < key.length && key[i] === "_") i++;
  let out = key.slice(0, i);
  for (; i < key.length; i++) {
    const ch = key[i] as string;
    const next = key[i + 1];
    if (ch === "_" && next !== undefined && /^[a-z0-9]$/.test(next)) {
      out += next.toUpperCase();
      i++;
    } else {
      out += ch;
    }
  }
  return out;
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  if (v === null || typeof v !== "object" || Array.isArray(v)) return false;
  const proto: unknown = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
}

function convert(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(convert);
  if (!isPlainObject(value)) return value;
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(value)) {
    const newKey = convertKey(key);
    if (Object.prototype.hasOwnProperty.call(out, newKey)) throw new Error(`key collision: "${newKey}" produced twice`);
    out[newKey] = key === "metadata" ? value[key] : convert(value[key]);
  }
  return out;
}

export function toCamelPayload(payload: unknown): unknown {
  return convert(payload);
}
