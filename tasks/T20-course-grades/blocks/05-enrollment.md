## Enrollment status

Only students whose `status` is `"enrolled"` receive a grade row. Students with status `"withdrawn"` have left the section; they receive a W from the registrar through a separate process, and they must not appear in the output of `courseGrades` at all, even if they had scores recorded before they withdrew. Students with status `"audit"` attend the section without credit. Instructors may record scores for auditors to give them feedback, but auditors are not graded, so they are also left out of the output.

Leaving these students out matters for more than the report card. The output is used to compute section statistics on the gradebook page, such as the class average and the grade distribution chart, and including withdrawn or auditing students would distort those numbers. The registrar sync also rejects any file that contains a grade for a student who is not enrolled for credit.

Status is compared exactly. The API always sends the three lowercase values listed in the data model, so there is no need to trim or lowercase the field. A student whose status changes during the term, for example from `"audit"` to `"enrolled"` before the census date, simply arrives with the new status on the next call; `courseGrades` does not keep any history between calls.

Leaving a student out of the output does not affect the rows of the other students in any way. Each enrolled student's grade depends only on that student's own scores and the section weights. There is no curving, ranking-based adjustment or scaling against the rest of the class in Markwell; instructors who want a curve apply it outside the system and enter adjusted exam scores themselves. Because of this independence, adding or removing one student from the roster never changes another student's row.

Advisors find withdrawn students through the registrar's own reports instead, so nothing is lost by leaving them out here.
