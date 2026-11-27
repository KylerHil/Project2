## Glossary

- **Section**: one offering of a course in one term, for example `MATH-110-03` in the fall term. Grades are always computed for one section at a time.
- **Student**: a person on the section roster, identified by a district student id such as `"H0049127"`. The same person in two sections appears as two separate `Student` records, in two separate calls.
- **Component**: one of the three graded categories used by every Markwell section: quizzes, assignments and the final exam.
- **Score**: a number recorded by the instructor for a single quiz, assignment or exam, expressed as a percentage of the available points. A score of 80 means the student earned 80% of the points for that item.
- **Component average**: the single percentage that summarizes a student's performance in one component. The final percentage is built from the component averages.
- **Weight**: the share of the final percentage that a component carries, configured per section by the instructor in the syllabus settings.
- **Final percentage**: the weighted result for the whole course, shown to students with one decimal place.
- **Letter grade**: the A to F grade derived from the final percentage and sent to the registrar.
- **Enrollment status**: whether the student is currently enrolled for credit, has withdrawn from the section, or is attending as an auditor.
- **Running grade**: a final percentage computed in the middle of the term from the scores entered so far. It uses exactly the same rules as the end-of-term grade.
- **Report card file**: the CSV produced at the end of the term from the rows returned by `courseGrades`, one line per student, in the order the rows are returned.
- **Roster**: the list of every student who has been attached to the section during the term, whatever their current status.

The glossary uses the same words as the gradebook user interface, so support staff and instructors can match what they read here to what they see on screen.
