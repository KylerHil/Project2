## Operations and support

Markwell runs in the district's private cloud. The API and the batch jobs are deployed together from the main branch every two weeks during the term. Releases are frozen for the two weeks around the grade submission deadline, so a change to `courseGrades` that misses the last release before the freeze waits until the following term.

When an instructor or student reports that a grade looks wrong, support staff first open the section in the gradebook and use the explain view, which lists the component values, the weights and the final percentage for one student. The explain view calls `courseGrades` for the whole section and picks out the relevant row, so it always shows exactly what the report card would contain. Most reports turn out to be a score entered in the wrong column or syllabus weights that do not match the printed syllabus.

If a calculation bug is confirmed, the team fixes it in the `grading` package, adds a regression test, and reruns the report card exporter for the affected sections. The registrar's office then decides whether corrected grades need to be resubmitted. Because archived report card files are kept, the team can always compare the old and new rows for every affected student and send a precise list of changes.

The batch job logs the number of sections processed, the number of rows written and the total running time, but never logs scores, names or grades, which are protected student records. `courseGrades` itself does not log anything.

Monitoring alerts the team if the end-of-term batch run takes more than ten minutes or if the registrar sync reports any rejected batch. Both alerts have fired only a handful of times since the package was introduced, and none were caused by the grading calculation itself.

Runbooks for the batch jobs are kept in the team wiki and are reviewed by the on-call developer at the start of each term.
