## Rounding

The `finalPercent` in each returned row is rounded to one decimal place. Exact halves are rounded up, toward the larger value, so a weighted result of 84.25 is reported as `84.3`, a result of 83.333… is reported as `83.3`, and a result of 86.66… is reported as `86.7`. The registrar requires one decimal place on every grade file, and the report card and the student portal show the same value.

The `quizAverage` and `assignmentAverage` fields are rounded in exactly the same way, to one decimal place with halves rounded up. They are rounded only for reporting: as stated for component values, the final percentage is computed from the unrounded averages and rounded once at the end. The `examScore` field is copied from the input without any rounding, since it is a single recorded score rather than a computed value.

The letter grade is derived from the rounded final percentage, not from the unrounded weighted result. A student whose weighted result is 89.96 is reported with a final percentage of `90` and therefore receives an A, because the student and the registrar see 90.0 and would not accept a B next to it. This rule was agreed with the academic senate in the spring of the second year of Markwell and is printed in the student handbook.

Scores are never negative, so the usual `Math.round(value * 10) / 10` expression rounds halves in the right direction and is the accepted implementation. Test data is chosen so that floating point noise in the last bits does not change the rounded result, and no extra epsilon handling is needed. Do not format the value as a string; the row holds a plain number, and the front end adds the trailing zero when it displays a value such as `90`.

Values that are already whole numbers, such as a final percentage of exactly 85, are simply returned as `85`.
