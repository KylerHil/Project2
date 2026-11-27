/**
 * Freezes the protocol: writes config/freeze-manifest.json with the SHA-256 of every input that defines
 * the study (tasks, prompt templates, study config, environment record, source code, lockfile).
 * `pnpm generate` refuses to run main stages if any of these files changed since the freeze.
 * Usage: pnpm freeze        (write)    |    pnpm freeze --check   (verify only)
 */
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { ROOT } from "../config.ts";

const INPUTS = ["tasks", "prompts", "src", "scripts", "config/study.json", "config/environment.json", "package.json", "pnpm-lock.yaml", "tsconfig.json"];
const MANIFEST = join(ROOT, "config", "freeze-manifest.json");

function walk(p: string): string[] {
  const abs = join(ROOT, p);
  if (!existsSync(abs)) return [];
  if (statSync(abs).isFile()) return [p];
  return readdirSync(abs).sort().flatMap((n) => walk(join(p, n)));
}

export function currentManifest(): { files: Record<string, string>; sha256: string } {
  const files = Object.fromEntries(
    INPUTS.flatMap(walk)
      .filter((f) => !f.includes(".DS_Store"))
      .map((f) => [relative(ROOT, join(ROOT, f)), createHash("sha256").update(readFileSync(join(ROOT, f))).digest("hex")]),
  );
  const sha256 = createHash("sha256").update(JSON.stringify(files)).digest("hex");
  return { files, sha256 };
}

export function frozenManifest(): { sha256: string; frozenAt: string; files: Record<string, string> } | null {
  return existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : null;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const cur = currentManifest();
  if (process.argv.includes("--check")) {
    const frozen = frozenManifest();
    if (!frozen) throw new Error("not frozen");
    const changed = Object.keys({ ...frozen.files, ...cur.files }).filter((f) => frozen.files[f] !== cur.files[f]);
    console.log(changed.length ? `CHANGED since freeze:\n  ${changed.join("\n  ")}` : `unchanged since ${frozen.frozenAt} (${frozen.sha256.slice(0, 12)})`);
    process.exitCode = changed.length ? 1 : 0;
  } else {
    writeFileSync(MANIFEST, JSON.stringify({ frozenAt: new Date().toISOString(), sha256: cur.sha256, files: cur.files }, null, 2) + "\n");
    console.log(`frozen ${Object.keys(cur.files).length} files, manifest ${cur.sha256}`);
  }
}
