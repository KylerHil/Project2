## Callers

Three parts of Markwell call `courseGrades`, and all of them pass the full roster of one section with the weights from that section's syllabus settings.

The gradebook page shows the running grade for every student in a column at the right side of the table and a summary panel with the class average and a distribution chart above it. It calls `courseGrades` in the browser whenever a score or weight changes. Students see their own running grade in the student portal, which calls the same API endpoint and then filters the result down to the single row that belongs to the signed-in student.

The report card exporter runs at the end of the term after the grade submission deadline. It calls `courseGrades` for each section, writes one CSV line per returned row in the order returned, and archives the file. The exported columns are the student id, the name, the three component fields, the final percentage and the letter. Archived files are kept for seven years and are the reference when a student disputes a grade.

The registrar sync reads the same rows and submits the letter grade of each student to the student information system through its batch interface. The student information system rejects the whole batch if it receives a letter outside the five allowed values or a grade for a student who is not enrolled for credit, which is why those rules are enforced in `courseGrades` rather than in the sync.

None of the callers modify the returned rows before using them, and none of them recompute any value. If a value in a row is wrong, it is wrong everywhere at once, which is both the main risk and the main benefit of keeping the calculation in one place. Changes to `courseGrades` are therefore reviewed by two developers and announced to the registrar's office before release.

A fourth caller, the advising dashboard, is planned for next year and will use the same rows without any changes.
