export interface Student {
  id: string;
  name: string;
  status: "enrolled" | "withdrawn" | "audit";
  quizzes: number[];
  assignments: number[];
  exam: number | null;
}

export interface Weights {
  quizzes: number;
  assignments: number;
  exam: number;
}

export interface GradeRow {
  studentId: string;
  name: string;
  quizAverage: number | null;
  assignmentAverage: number | null;
  examScore: number | null;
  finalPercent: number;
  letter: "A" | "B" | "C" | "D" | "F";
}

const mean = (xs: readonly number[]): number | null =>
  xs.length === 0 ? null : xs.reduce((a, b) => a + b, 0) / xs.length;

const round1 = (x: number): number => Math.round(x * 10) / 10;

function quizMean(quizzes: readonly number[]): number | null {
  if (quizzes.length < 3) return mean(quizzes);
  // Lowest quiz is dropped once students have three or more quizzes.
  const sorted = [...quizzes].sort((a, b) => a - b);
  return mean(sorted.slice(1));
}

function letterFor(p: number): GradeRow["letter"] {
  if (p >= 90) return "A";
  if (p >= 80) return "B";
  if (p >= 70) return "C";
  if (p >= 60) return "D";
  return "F";
}

const cmp = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

export function courseGrades(students: readonly Student[], weights: Weights): GradeRow[] {
  const rows: GradeRow[] = [];
  for (const s of students) {
    if (s.status === "withdrawn") continue;
    const q = quizMean(s.quizzes);
    const a = mean(s.assignments);
    const e = s.exam;
    let sum = 0;
    let total = 0;
    for (const [value, w] of [
      [q, weights.quizzes],
      [a, weights.assignments],
      [e, weights.exam],
    ] as const) {
      if (value === null || w === 0) continue;
      sum += value * w;
      total += w;
    }
    const finalPercent = total === 0 ? 0 : round1(sum / total);
    rows.push({
      studentId: s.id,
      name: s.name,
      quizAverage: q === null ? null : round1(q),
      assignmentAverage: a === null ? null : round1(a),
      examScore: e,
      finalPercent,
      letter: letterFor(finalPercent),
    });
  }
  return rows.sort((x, y) => y.finalPercent - x.finalPercent || cmp(x.name, y.name) || cmp(x.studentId, y.studentId));
}
