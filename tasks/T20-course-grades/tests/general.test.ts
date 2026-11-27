import { test } from "node:test";
import assert from "node:assert/strict";
import { courseGrades } from "./solution.ts";
import type { Student, Weights } from "./reference.ts";
const student = (p: Partial<Student>): Student => ({
  id: "s1",
  name: "Doe, Jo",
  status: "enrolled",
  quizzes: [],
  assignments: [],
  exam: null,
  ...p,
});
const W: Weights = { quizzes: 0.2, assignments: 0.4, exam: 0.4 };
const EXAM_ONLY: Weights = { quizzes: 0, assignments: 0, exam: 1 };

// General tests never give a student more than two quiz scores.
test("empty input gives an empty array", () => {
  assert.deepEqual(courseGrades([], W), []);
});

test("full row for a student with every component", () => {
  const rows = courseGrades([student({ quizzes: [80, 90], assignments: [70, 80, 90], exam: 88 })], W);
  assert.deepEqual(rows, [
    { studentId: "s1", name: "Doe, Jo", quizAverage: 85, assignmentAverage: 80, examScore: 88, finalPercent: 84.2, letter: "B" },
  ]);
});

test("weights on any scale give the same result", () => {
  const s = [student({ quizzes: [80, 90], assignments: [70, 80, 90], exam: 88 })];
  assert.deepEqual(courseGrades(s, { quizzes: 20, assignments: 40, exam: 40 }), courseGrades(s, W));
  assert.equal(courseGrades(s, { quizzes: 20, assignments: 40, exam: 40 })[0]!.finalPercent, 84.2);
});

test("withdrawn and auditing students are left out", () => {
  const rows = courseGrades(
    [
      student({ id: "w", status: "withdrawn", exam: 95 }),
      student({ id: "a", status: "audit", exam: 95 }),
      student({ id: "e", status: "enrolled", exam: 75 }),
    ],
    EXAM_ONLY,
  );
  assert.deepEqual(rows.map((r) => r.studentId), ["e"]);
  assert.deepEqual(courseGrades([student({ status: "withdrawn", exam: 80 })], W), []);
});

test("missing exam redistributes its weight", () => {
  const [row] = courseGrades([student({ quizzes: [90], assignments: [80], exam: null })], W);
  assert.deepEqual(row, {
    studentId: "s1", name: "Doe, Jo", quizAverage: 90, assignmentAverage: 80, examScore: null, finalPercent: 83.3, letter: "B",
  });
});

test("student with no scores gets zero and F", () => {
  assert.deepEqual(courseGrades([student({})], W), [
    { studentId: "s1", name: "Doe, Jo", quizAverage: null, assignmentAverage: null, examScore: null, finalPercent: 0, letter: "F" },
  ]);
});

test("zero-weight component is reported but does not count", () => {
  const [row] = courseGrades(
    [student({ quizzes: [100], assignments: [70], exam: 70 })],
    { quizzes: 0, assignments: 0.5, exam: 0.5 },
  );
  assert.equal(row!.quizAverage, 100);
  assert.equal(row!.finalPercent, 70);
  assert.equal(row!.letter, "C");
  const [only] = courseGrades([student({ quizzes: [95] })], { quizzes: 0, assignments: 1, exam: 1 });
  assert.equal(only!.finalPercent, 0);
  assert.equal(only!.letter, "F");
});

test("letter boundaries use the rounded final percentage", () => {
  const cases: [number, number, string][] = [
    [90, 90, "A"], [89.94, 89.9, "B"], [89.96, 90, "A"], [80, 80, "B"], [79.9, 79.9, "C"],
    [70, 70, "C"], [60, 60, "D"], [59.9, 59.9, "F"], [12, 12, "F"],
  ];
  for (const [exam, final, letter] of cases) {
    const [row] = courseGrades([student({ exam })], EXAM_ONLY);
    assert.equal(row!.examScore, exam);
    assert.equal(row!.finalPercent, final, `exam ${exam}`);
    assert.equal(row!.letter, letter, `exam ${exam}`);
  }
});

test("rows are sorted by final percentage, then name, then id", () => {
  const rows = courseGrades(
    [
      student({ id: "s4", name: "Zhu, Li", exam: 70 }),
      student({ id: "s3", name: "Abe, Ken", exam: 85 }),
      student({ id: "s9", name: "Moss, Ann", exam: 85 }),
      student({ id: "s2", name: "Moss, Ann", exam: 85 }),
      student({ id: "s1", name: "Ruiz, Eva", exam: 92 }),
    ],
    EXAM_ONLY,
  );
  assert.deepEqual(rows.map((r) => r.studentId), ["s1", "s3", "s2", "s9", "s4"]);
});

test("name ties use plain string comparison", () => {
  const rows = courseGrades(
    [student({ id: "x", name: "adams, Bo", exam: 80 }), student({ id: "y", name: "Zane, Al", exam: 80 })],
    EXAM_ONLY,
  );
  assert.deepEqual(rows.map((r) => r.studentId), ["y", "x"]);
});

test("extra credit is not capped", () => {
  const [row] = courseGrades([student({ assignments: [104, 100], exam: 104 })], { quizzes: 1, assignments: 1, exam: 1 });
  assert.equal(row!.assignmentAverage, 102);
  assert.equal(row!.finalPercent, 103);
  assert.equal(row!.letter, "A");
});

test("component averages are rounded to one decimal, halves up", () => {
  const [row] = courseGrades([student({ quizzes: [84.5, 84], assignments: [80, 85, 85] })], { quizzes: 1, assignments: 0, exam: 0 });
  assert.equal(row!.quizAverage, 84.3);
  assert.equal(row!.assignmentAverage, 83.3);
  assert.equal(row!.finalPercent, 84.3);
});

test("final percentage uses unrounded averages", () => {
  // assignments mean 80.0333..., exam 80.09: (80.0333... + 80.09) / 2 = 80.0617 -> 80.1
  const [row] = courseGrades([student({ assignments: [80, 80, 80.1], exam: 80.09 })], { quizzes: 0, assignments: 1, exam: 1 });
  assert.equal(row!.assignmentAverage, 80);
  assert.equal(row!.finalPercent, 80.1);
});

test("does not mutate inputs", () => {
  const s = Object.freeze([
    Object.freeze(student({ id: "b", name: "B", quizzes: Object.freeze([70, 60]) as number[], assignments: Object.freeze([90, 50]) as number[], exam: 65 })),
    Object.freeze(student({ id: "a", name: "A", quizzes: Object.freeze([100]) as number[], exam: 90 })),
  ]);
  const rows = courseGrades(s, Object.freeze({ ...W }));
  assert.deepEqual(rows.map((r) => r.studentId), ["a", "b"]);
  assert.equal(rows[1]!.finalPercent, 67);
});
