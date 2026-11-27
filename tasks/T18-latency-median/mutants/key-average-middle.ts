export interface Sample {
  method: string;
  route: string;
  durationMs: number;
  status: number;
  synthetic: boolean;
}

export interface EndpointStats {
  endpoint: string;
  count: number;
  minMs: number;
  maxMs: number;
  medianMs: number;
}

function endpointKey(s: Sample): string {
  let route = s.route;
  while (route.length > 1 && route.endsWith("/")) route = route.slice(0, -1);
  return `${s.method.toUpperCase()} ${route}`;
}

function included(s: Sample): boolean {
  return !s.synthetic && s.status !== 0 && Number.isFinite(s.durationMs) && s.durationMs >= 0;
}

export function latencyReport(samples: readonly Sample[]): EndpointStats[] {
  const groups = new Map<string, number[]>();
  for (const s of samples) {
    if (!included(s)) continue;
    const key = endpointKey(s);
    const list = groups.get(key);
    if (list) list.push(s.durationMs);
    else groups.set(key, [s.durationMs]);
  }
  const rows: EndpointStats[] = [];
  for (const [endpoint, durations] of groups) {
    const sorted = [...durations].sort((a, b) => a - b);
    const n = sorted.length;
    rows.push({
      endpoint,
      count: n,
      minMs: sorted[0]!,
      maxMs: sorted[n - 1]!,
      medianMs: n % 2 === 1 ? sorted[(n - 1) / 2]! : (sorted[n / 2 - 1]! + sorted[n / 2]!) / 2,
    });
  }
  rows.sort((a, b) => b.count - a.count || (a.endpoint < b.endpoint ? -1 : a.endpoint > b.endpoint ? 1 : 0));
  return rows;
}
