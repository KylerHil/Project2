export type ConfigScalar = string | number | boolean | null;

export type ConfigValue = ConfigScalar | ConfigValue[] | ConfigObject;

export interface ConfigObject {
  [key: string]: ConfigValue;
}

function walk(value: ConfigValue | undefined, path: string, out: Record<string, ConfigScalar>): void {
  if (value === undefined) return;
  if (value === null || typeof value !== "object") {
    if (typeof value === "number" && !Number.isFinite(value)) throw new Error(`non-finite number at ${path}`);
    out[path] = value;
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, i) => walk(item, `${path}[${i}]`, out));
    return;
  }
  for (const key of Object.keys(value)) {
    const child = value[key];
    if (child === undefined) continue;
    if (key === "" || key.includes(".")) throw new Error(`invalid configuration key "${key}" at ${path || "(root)"}`);
    walk(child, path === "" ? key : `${path}.${key}`, out);
  }
}

export function flattenConfig(obj: ConfigObject): Record<string, ConfigScalar> {
  const out: Record<string, ConfigScalar> = {};
  walk(obj, "", out);
  return out;
}
