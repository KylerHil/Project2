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
const QUIZ_ONLY: Weights = { quizzes: 1, assignments: 0, exam: 0 };

test("lowest of three quiz scores is removed", () => {
  const [row] = courseGrades([student({ quizzes: [60, 80, 100] })], QUIZ_ONLY);
  assert.equal(row!.quizAverage, 90);
  assert.equal(row!.finalPercent, 90);
  assert.equal(row!.letter, "A");
});

test("only one of several equal lowest scores is removed", () => {
  const [row] = courseGrades([student({ quizzes: [70, 100, 70] })], QUIZ_ONLY);
  assert.equal(row!.quizAverage, 85);
});

test("removed quiz affects the weighted final percentage", () => {
  const [row] = courseGrades(
    [student({ quizzes: [90, 50, 80, 70, 100], assignments: [80], exam: 90 })],
    { quizzes: 0.2, assignments: 0.4, exam: 0.4 },
  );
  assert.deepEqual(row, {
    studentId: "s1", name: "Doe, Jo", quizAverage: 85, assignmentAverage: 80, examScore: 90, finalPercent: 85, letter: "B",
  });
});

test("removal changes the row order; two quizzes are all kept", () => {
  const rows = courseGrades(
    [student({ id: "b", name: "B", quizzes: [90, 90] }), student({ id: "a", name: "Z", quizzes: [40, 100, 100] })],
    QUIZ_ONLY,
  );
  assert.deepEqual(rows.map((r) => [r.studentId, r.quizAverage]), [["a", 100], ["b", 90]]);
});

test("removal works on frozen input without mutating it", () => {
  const quizzes = Object.freeze([95, 65, 75]) as number[];
  const [row] = courseGrades(Object.freeze([Object.freeze(student({ quizzes }))]), QUIZ_ONLY);
  assert.equal(row!.quizAverage, 85);
  assert.deepEqual([...quizzes], [95, 65, 75]);
});
