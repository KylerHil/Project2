## Project overview

Markwell is the gradebook used by the Harborview Community College district for its credit courses. Instructors record quiz, assignment and exam scores in Markwell during the term, either by typing them into the section gradebook page or by importing a CSV file exported from the learning management system. At the end of the term, and on demand during it, Markwell computes a final percentage and a letter grade for every student in a section.

The `courseGrades` function is the one place where that computation happens. It receives the students of a single course section together with the section's component weights and returns one row per graded student. The gradebook page calls it to show running grades, the report card exporter calls it to produce the official end-of-term file, and the registrar sync calls it before letter grades are submitted to the student information system. Because all three callers rely on the same function, a student never sees one grade on the gradebook page and a different one on a transcript.

Markwell is maintained by a small team inside the district's academic technology office. The codebase is a TypeScript monorepo with a web front end, a Node.js API, and a shared `grading` package that contains `courseGrades` and a few related helpers. The shared package has no runtime dependencies and is imported by both the API and the batch jobs, which is why it is written as plain functions over plain data.

This module deliberately knows nothing about terms, sections, instructors or permissions. Those concerns are handled by the API layer, which loads the relevant records, checks that the caller may see them, and passes only the data needed for the calculation. Everything `courseGrades` needs is contained in its two arguments.

About 1,900 sections and 38,000 students are graded through Markwell each term, across four campuses and the online college.
