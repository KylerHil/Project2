## Component values

For each enrolled student, `courseGrades` first summarizes each component as a single number. The exam component is the simplest: its value is the `exam` score itself when it is present, and the component is unavailable when `exam` is `null`. The exam score is used exactly as recorded.

The assignment average is the arithmetic mean of all the numbers in the `assignments` array: their sum divided by how many there are. The quiz average summarizes the `quizzes` array as a mean percentage in the same way. Inside a component, scores are not weighted by the number of points the item was originally out of, because the gradebook already stores every score as a percentage. Instructors who want a long project to count more than a short worksheet are advised to set up the project as a separate section component through a support request rather than relying on point totals.

A component with no scores is unavailable. When the `assignments` array is empty, the assignment average is `null`; when the `quizzes` array is empty, the quiz average is `null`. An unavailable component is not the same as a component whose value is zero: a student who scored zero on a quiz has a quiz average, while a student who has not taken any quiz yet does not.

Component values are computed from the raw scores, never from rounded intermediate values. The final percentage is calculated from the unrounded component values, and only the numbers placed in the returned row are rounded. This keeps the final percentage stable when an instructor changes the rounding of the display on the gradebook page.

The order of scores inside an array has no effect on any average. The API keeps the gradebook order only so that the front end can show the scores next to the right column headings.

Exam scores are never averaged with anything, since each section has at most one final exam recorded per student.
