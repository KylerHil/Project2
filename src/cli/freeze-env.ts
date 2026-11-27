/**
 * Records the exact runtime environment to config/environment.json: Ollama version, model digest,
 * quantization and template, Node/TypeScript versions, and a hash of the study config.
 * Usage: pnpm freeze-env
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, loadConfig } from "../config.ts";

const cfg = loadConfig();
const get = async (path: string, body?: unknown) => {
  const res = await fetch(`${cfg.model.baseUrl}${path}`, body ? { method: "POST", body: JSON.stringify(body) } : undefined);
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return (await res.json()) as Record<string, unknown>;
};
const version = await get("/api/version");
const show = await get("/api/show", { model: cfg.model.servedName });
const tags = (await get("/api/tags")) as { models: { name: string; digest: string; size: number }[] };
const tag = tags.models.find((m) => m.name === cfg.model.servedName);
const details = show.details as Record<string, unknown>;
const env = {
  recordedAt: new Date().toISOString(),
  ollamaVersion: version.version,
  model: {
    servedName: cfg.model.servedName,
    digest: tag?.digest,
    sizeBytes: tag?.size,
    family: details.family,
    parameterSize: details.parameter_size,
    quantization: details.quantization_level,
    format: details.format,
    templateSha256: createHash("sha256").update(String(show.template ?? "")).digest("hex"),
    modelfileParameters: show.parameters ?? null,
  },
  node: process.version,
  typescript: execFileSync(join(ROOT, "node_modules", ".bin", "tsc"), ["--version"]).toString().trim(),
  macos: execFileSync("sw_vers", ["-productVersion"]).toString().trim(),
  studyConfigSha256: createHash("sha256").update(readFileSync(join(ROOT, "config", "study.json"))).digest("hex"),
};
writeFileSync(join(ROOT, "config", "environment.json"), JSON.stringify(env, null, 2) + "\n");
console.log(JSON.stringify(env, null, 2));
