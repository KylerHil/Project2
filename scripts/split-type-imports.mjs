// Rewrites task tests so they import only runtime values from ./solution.ts and take types from
// ./reference.ts (type-only, erased at runtime). Idempotent. Usage: node scripts/split-type-imports.mjs
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
const roots = ["tasks", "pilot-tasks"];
const IMPORT = /^import\s*(type\s*)?\{([^}]*)\}\s*from\s*"\.\/solution\.ts";\s*$/m;
for (const root of roots) {
  for (const t of readdirSync(root)) {
    for (const f of ["general.test.ts", "key.test.ts"]) {
      const p = join(root, t, "tests", f);
      if (!existsSync(p)) continue;
      let src = readFileSync(p, "utf8");
      const m = src.match(IMPORT);
      if (!m) continue;
      const specs = m[2].split(",").map((s) => s.trim()).filter(Boolean);
      const types = m[1] ? specs : specs.filter((s) => s.startsWith("type ")).map((s) => s.slice(5).trim());
      const values = m[1] ? [] : specs.filter((s) => !s.startsWith("type "));
      if (!types.length) continue;
      const lines = [];
      if (values.length) lines.push(`import { ${values.join(", ")} } from "./solution.ts";`);
      lines.push(`import type { ${types.join(", ")} } from "./reference.ts";`);
      src = src.replace(IMPORT, lines.join("\n"));
      writeFileSync(p, src);
      console.log(`${p}: values [${values}] types [${types}]`);
    }
  }
}
