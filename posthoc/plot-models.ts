/**
 * Post-hoc. Writes results/figures/position-curve-models.svg: key-requirement satisfaction by
 * position (with 95% task-bootstrap CIs) for Qwen3-Coder (frozen baseline) and the two extra models
 * run with posthoc/models.ts. No plotting dependencies.
 * Usage: node posthoc/plot-models.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { RESULTS_DIR, loadConfig } from "../src/config.ts";

const cfg = loadConfig();
const P = cfg.positions;
type Curve = { rate: Record<number, number>; ci: Record<number, [number, number]> };

const base = JSON.parse(readFileSync(join(RESULTS_DIR, "baseline", "analysis.json"), "utf8")).keyPass;
const qwen: Curve = { rate: base.rates, ci: base.ci95.positions };
const fromModel = (slug: string): Curve => {
  const k = JSON.parse(readFileSync(join(RESULTS_DIR, "models", slug, "report.json"), "utf8")).keyPass;
  return {
    rate: Object.fromEntries(P.map((p) => [p, k[`position ${p}`].value])),
    ci: Object.fromEntries(P.map((p) => [p, k[`position ${p}`].ci95])),
  };
};

// Categorical slots 1-3 (validated: CVD ΔE 12.6, normal 28.1); contrast WARN relieved by direct labels,
// distinct marker shapes and the tables in the report.
const series = [
  { label: "gpt-oss 20B", color: "#f47230", shape: "square", dx: -7, data: fromModel("gpt-oss-20b") },
  { label: "Qwen3-Coder 30B", color: "#257de0", shape: "circle", dx: 0, data: qwen },
  { label: "DeepSeek-Coder-V2-Lite 16B", color: "#00b894", shape: "triangle", dx: 7, data: fromModel("deepseek-coder-v2-16b") },
];

const W = 720, H = 420, L = 64, R = 200, T = 24, B = 64;
const x = (pos: number) => L + ((pos - 1) / 19) * (W - L - R);
const y = (v: number) => T + (1 - v) * (H - T - B);
const ink = "#1f2937", muted = "#6b7280";
const parts: string[] = [];
for (let v = 0; v <= 1.0001; v += 0.2) {
  parts.push(`<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#e5e7eb"/>`);
  parts.push(`<text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="${muted}">${Math.round(v * 100)}%</text>`);
}
for (const p of P) parts.push(`<text x="${x(p)}" y="${H - B + 20}" text-anchor="middle" font-size="12" fill="${muted}">${p}${p === 10 ? " (middle)" : ""}</text>`);
parts.push(`<text x="${(L + W - R) / 2}" y="${H - B + 44}" text-anchor="middle" font-size="13" fill="${ink}">Key requirement position (block of 20)</text>`);
parts.push(`<text transform="translate(16 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle" font-size="13" fill="${ink}">Key requirement met</text>`);

const marker = (shape: string, cx: number, cy: number, c: string) =>
  shape === "square"
    ? `<rect x="${cx - 4.5}" y="${cy - 4.5}" width="9" height="9" rx="1.5" fill="${c}" stroke="#fff" stroke-width="2"/>`
    : shape === "triangle"
      ? `<path d="M${cx} ${cy - 6} L${cx + 5.5} ${cy + 4} L${cx - 5.5} ${cy + 4} Z" fill="${c}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`
      : `<circle cx="${cx}" cy="${cy}" r="5" fill="${c}" stroke="#fff" stroke-width="2"/>`;

for (const s of series) {
  for (const p of P) {
    const [lo, hi] = s.data.ci[p]!;
    parts.push(`<line x1="${x(p) + s.dx}" x2="${x(p) + s.dx}" y1="${y(lo)}" y2="${y(hi)}" stroke="${s.color}" stroke-width="1.5" opacity="0.45"/>`);
  }
}
for (const s of series) {
  const pts = P.map((p) => [x(p) + s.dx, y(s.data.rate[p]!)] as const);
  parts.push(`<polyline fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" points="${pts.map((q) => q.join(",")).join(" ")}"/>`);
  pts.forEach(([px, py]) => parts.push(marker(s.shape, px, py, s.color)));
  const end = s.data.rate[20]!;
  const ly = y(end) + 4;
  parts.push(marker(s.shape, W - R + 22, ly - 4, s.color));
  parts.push(`<text x="${W - R + 32}" y="${ly}" font-size="12" fill="${ink}">${s.label}</text>`);
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Helvetica, Arial, sans-serif"><rect width="100%" height="100%" fill="#fff"/>${parts.join("")}</svg>\n`;
mkdirSync(join(RESULTS_DIR, "figures"), { recursive: true });
writeFileSync(join(RESULTS_DIR, "figures", "position-curve-models.svg"), svg);
console.log("wrote results/figures/position-curve-models.svg");
