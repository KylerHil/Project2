## Score values

Scores are percentages of the available points for an item. Most scores lie between 0 and 100, and many are whole numbers, but fractional scores such as `87.5` are common because the gradebook converts point totals to percentages before storing them. `courseGrades` must handle fractional scores exactly like whole ones.

Scores above 100 are allowed. Instructors award extra credit by recording a score such as `104` on an assignment or `110` on an exam, and some quizzes have bonus questions. These scores are used as recorded; they are not capped at 100 before averaging, and the resulting component averages and final percentage may also be above 100. A final percentage above 100 earns an A like any other value of 90 or more, and it is reported as is, for example `101.2`.

Scores are never negative. The gradebook page and the CSV import both reject negative values, and `courseGrades` does not need to check for them. Scores are always finite numbers; the API converts empty cells to missing items rather than to `NaN`, so a score that is present is always usable in arithmetic.

There is no separate field for excused work. When an instructor excuses a student from an item, the item is simply not recorded for that student, which means it does not appear in the corresponding array. From the point of view of `courseGrades`, an excused item and an item that has not been graded yet look the same, and both are handled by computing the average over the scores that are present.

Score precision is limited to two decimal places by the database column type, so values like `87.25` can appear but values like `87.333` cannot. Averages of such scores can still have many decimal places, which is why the rounding rules matter.

Instructors are encouraged to keep extra credit modest, but Markwell itself sets no upper limit on any recorded score.
