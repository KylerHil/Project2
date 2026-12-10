"""
POST-HOC, exploratory (not part of the frozen protocol).

Does it matter whether the key rule comes before or after the block it depends on
(the block describing the behaviour the rule modifies), once position is accounted for?
Uses the saved scores of results/baseline and results/front-followup; no new generations.

Model (linear probability, task fixed effects): keyPass ~ task + run + position + after
where after = the key rule comes after its base block. 95% CIs by bootstrapping tasks
(2,000 resamples, seed 5090). Run: python3 posthoc/dependency.py
"""
import json, random
from collections import defaultdict

# Block each key rule depends on (number of the surrounding block in tasks/<id>/blocks/).
CLEAR = {"T01": 10, "T06": 7, "T08": 8, "T09": 5, "T11": 7, "T13": 5, "T14": 4,
         "T15": 3, "T16": 6, "T18": 8, "T19": 4, "T20": 6}
# Rules that add a check or touch several blocks: best guess, robustness check only.
AMBIGUOUS = {"T02": 3, "T03": 11, "T04": 6, "T05": 5, "T07": 8, "T10": 5, "T12": 8, "T17": 6}

def load():
    rows = []
    for stage, run in [("baseline", 0), ("front-followup", 1)]:
        for line in open(f"results/{stage}/scores.jsonl"):
            s = json.loads(line)
            rows.append((s["taskId"][:3], s["position"], run, int(s["keyPass"])))
    return rows

def features(rows, base):
    out = []
    for t, p, run, k in rows:
        if t not in base: continue
        j = base[t]                      # surrounding block j sits at position j if j < p, else j + 1
        after = 1 if p > j else 0
        out.append((t, [p, run, after], k))
    return out

def ols_fe(data):
    """OLS after demeaning within task. Returns coefficients for [position, run, after]."""
    g = defaultdict(list)
    for t, x, y in data: g[t].append((x, y))
    X, Y = [], []
    for lst in g.values():
        mx = [sum(x[i] for x, _ in lst) / len(lst) for i in range(3)]
        my = sum(y for _, y in lst) / len(lst)
        for x, y in lst:
            X.append([x[i] - mx[i] for i in range(3)]); Y.append(y - my)
    A = [[sum(r[i] * r[j] for r in X) for j in range(3)] for i in range(3)]
    b = [sum(r[i] * y for r, y in zip(X, Y)) for i in range(3)]
    # solve 3x3 by Gaussian elimination
    M = [A[i] + [b[i]] for i in range(3)]
    for c in range(3):
        piv = max(range(c, 3), key=lambda r: abs(M[r][c])); M[c], M[piv] = M[piv], M[c]
        for r in range(3):
            if r != c:
                f = M[r][c] / M[c][c]
                M[r] = [a - f * bb for a, bb in zip(M[r], M[c])]
    return [M[i][3] / M[i][i] for i in range(3)]

def report(name, base, rows):
    data = features(rows, base)
    coef = ols_fe(data)
    by = defaultdict(list)
    for d in data: by[d[0]].append(d)
    tasks = sorted(by); rng = random.Random(5090); draws = []
    for _ in range(2000):
        samp = []
        for i, t in enumerate(rng.choices(tasks, k=len(tasks))):
            samp += [(t + str(i), x, y) for _, x, y in by[t]]
        try: draws.append(ols_fe(samp))
        except ZeroDivisionError: pass
    ci = lambda k: sorted(d[k] for d in draws)
    lo = lambda k: 100 * ci(k)[int(0.025 * len(draws))]; hi = lambda k: 100 * ci(k)[int(0.975 * len(draws)) - 1]
    bef = [y for _, x, y in data if x[2] == 0]; aft = [y for _, x, y in data if x[2] == 1]
    print(f"\n{name}: {len(tasks)} tasks, {len(data)} generations")
    print(f"  raw key pass: before base block {100*sum(bef)/len(bef):.1f}% (n={len(bef)}), after {100*sum(aft)/len(aft):.1f}% (n={len(aft)})")
    print(f"  after-base effect, holding position: {100*coef[2]:+.1f} pts [{lo(2):.1f}, {hi(2):.1f}]")
    print(f"  position slope, holding after-base:  {100*coef[0]:+.2f} pts/block [{lo(0):.2f}, {hi(0):.2f}]")
    return {"tasks": len(tasks), "generations": len(data), "rawBefore": sum(bef)/len(bef), "rawAfter": sum(aft)/len(aft),
            "afterEffect": coef[2], "afterCI": [lo(2)/100, hi(2)/100], "positionSlope": coef[0], "positionCI": [lo(0)/100, hi(0)/100]}

rows = load()
out = {"clear": report("Clear dependencies", CLEAR, rows),
       "all": report("All 20 tasks (ambiguous ones by best guess)", {**CLEAR, **AMBIGUOUS}, rows),
       "baseBlocks": {"clear": CLEAR, "ambiguous": AMBIGUOUS}}
json.dump(out, open("results/dependency-analysis.json", "w"), indent=2)
