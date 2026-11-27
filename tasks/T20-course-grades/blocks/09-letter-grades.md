## Letter grades

Markwell uses the district's standard five-letter scale with no plus or minus grades. The letter is chosen from the rounded final percentage using these lower bounds:

- `"A"` for a final percentage of 90 or more,
- `"B"` for 80 or more and less than 90,
- `"C"` for 70 or more and less than 80,
- `"D"` for 60 or more and less than 70,
- `"F"` for anything below 60.

The bounds are inclusive at the bottom: exactly `80` is a B and exactly `60` is a D, while `79.9` is a C and `59.9` is an F. Final percentages above 100, which are possible with extra credit, still earn an A; there is no grade above A, and no special marker is added.

The scale is the same for every section and is not configurable. Several departments have asked for plus and minus grades over the years, and the request is tracked in the product backlog, but the student information system currently accepts only these five letters for credit courses. If the scale ever changes, it will be introduced as a new version of the `grading` package with a migration plan, not as an option on this function.

Pass and no-pass courses are not graded by `courseGrades`. They use a separate function in the same package that compares the final percentage with a single threshold. That function reuses the same weighted calculation through a shared helper, which is one reason the helpers in this package should stay small and pure.

The letter is returned as one of the five uppercase string literals in the `GradeRow` type. Callers compare it directly and map it to grade points themselves, so no other spelling or extra whitespace is acceptable. Lowercase letters in particular would be rejected by the student information system.

Instructors can preview the letter for each student on the gradebook page before submitting grades to the registrar.
