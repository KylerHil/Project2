/**
 * Writes results/figures/position-curve.svg: key-requirement satisfaction by position (with 95% CIs)
 * for every stage that has an analysis.json. No plotting dependencies.
 * Usage: pnpm plot
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { RESULTS_DIR, loadConfig } from "../config.ts";

interface MetricReport {
  rates: Record<string, number>;
  ci95: { positions: Record<string, [number, number]> };
}
const cfg = loadConfig();
const series = [
  { stage: "baseline", label: "Baseline", color: "#2563eb", dx: 0 },
  { stage: "checklist", label: "Checklist reminder", color: "#d97706", dx: -6 },
  { stage: "paragraph", label: "Paragraph reminder", color: "#059669", dx: 6 },
]
  .map((s) => {
    const p = join(RESULTS_DIR, s.stage, "analysis.json");
    return existsSync(p) ? { ...s, data: (JSON.parse(readFileSync(p, "utf8")) as { keyPass: MetricReport }).keyPass } : null;
  })
  .filter((s) => s !== null);
if (!series.length) throw new Error("no analysis.json found; run pnpm analyze first");

const W = 640, H = 400, L = 64, R = 24, T = 28, B = 84;
const x = (pos: number) => L + ((pos - 1) / 19) * (W - L - R);
const y = (v: number) => T + (1 - v) * (H - T - B);
const parts: string[] = [];
for (let v = 0; v <= 1.0001; v += 0.2) {
  parts.push(`<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#e5e7eb"/>`);
  parts.push(`<text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="#4b5563">${Math.round(v * 100)}%</text>`);
}
for (const p of cfg.positions) {
  parts.push(`<text x="${x(p)}" y="${H - B + 20}" text-anchor="middle" font-size="12" fill="#4b5563">${p}</text>`);
}
parts.push(`<text x="${(L + W - R) / 2}" y="${H - B + 42}" text-anchor="middle" font-size="13" fill="#111827">Key requirement position (block of 20)</text>`);
parts.push(`<text transform="translate(16 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle" font-size="13" fill="#111827">Key-requirement satisfaction</text>`);
series.forEach((s, i) => {
  const pts = cfg.positions.map((p) => [x(p) + s.dx, y(s.data.rates[p]!)] as const);
  for (const p of cfg.positions) {
    const [lo, hi] = s.data.ci95.positions[p]!;
    parts.push(`<line x1="${x(p) + s.dx}" x2="${x(p) + s.dx}" y1="${y(lo)}" y2="${y(hi)}" stroke="${s.color}" stroke-width="1.5" opacity="0.6"/>`);
  }
  parts.push(`<polyline fill="none" stroke="${s.color}" stroke-width="2" points="${pts.map((q) => q.join(",")).join(" ")}"/>`);
  pts.forEach(([px, py]) => parts.push(`<circle cx="${px}" cy="${py}" r="4" fill="${s.color}"/>`));
  const lx = L + i * 190;
  parts.push(`<rect x="${lx}" y="${H - 24}" width="12" height="12" fill="${s.color}"/><text x="${lx + 18}" y="${H - 14}" font-size="12" fill="#111827">${s.label}</text>`);
});
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Helvetica, Arial, sans-serif"><rect width="100%" height="100%" fill="#fff"/>${parts.join("")}</svg>\n`;
mkdirSync(join(RESULTS_DIR, "figures"), { recursive: true });
writeFileSync(join(RESULTS_DIR, "figures", "position-curve.svg"), svg);
console.log("wrote results/figures/position-curve.svg");
