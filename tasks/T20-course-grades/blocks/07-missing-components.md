## Missing components

During the term many students do not yet have scores in every component. The final exam in particular is only graded in the last week, so running grades for most of the term are computed without it. Markwell handles this by leaving the unavailable component out of the calculation entirely, which spreads its weight proportionally across the components that are available.

For example, with weights `0.2` for quizzes, `0.4` for assignments and `0.4` for the exam, a student with a quiz average of 90, an assignment average of 80 and no exam score has a final percentage of `(0.2 × 90 + 0.4 × 80) / (0.2 + 0.4)`, which is 83.33…, reported as `83.3`. The exam weight is not added to the denominator because the exam is unavailable. Once the exam is graded, the same student is recalculated with all three components and the full total weight.

A missing component is never treated as a score of zero. The previous gradebook did exactly that, which made running grades in the first weeks of the term look like failing grades and produced a steady stream of worried emails to instructors and advisors. Treating missing work as zero is now the instructor's decision: an instructor who wants a missed quiz to count as zero records a score of 0 for it, and that score then appears in the `quizzes` array like any other.

The `examScore` field in the returned row is `null` when the exam is unavailable, and `quizAverage` or `assignmentAverage` is `null` when that component is unavailable. The front end shows a dash for these values. When no component is available at all, every component field is `null`, and the final percentage and letter follow the zero total weight rule for weights.

Instructors are reminded of this behaviour in the gradebook help text, next to the column that shows the running grade.
