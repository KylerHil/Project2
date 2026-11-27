## Data model

A `Student` record has an `id`, a `name`, a `status`, and three score fields. `quizzes` and `assignments` are arrays of numbers, one entry per graded item, in the order the items appear in the gradebook. `exam` is a single number when the final exam has been graded and `null` when it has not. Ungraded quizzes and assignments are not represented at all: the API only includes items that have a recorded score, so an item the instructor has not marked yet simply does not appear in the array.

`status` is one of `"enrolled"`, `"withdrawn"` or `"audit"`. The API loads every student who has ever been on the section roster, so withdrawn students and auditors do appear in the input.

A `Weights` record has three numbers, `quizzes`, `assignments` and `exam`, giving the weight of each component. A `GradeRow` has the `studentId` and `name` copied from the student, the `quizAverage`, `assignmentAverage` and `examScore` used for the calculation, the `finalPercent`, and the `letter`. The three component fields are numbers when the component has at least one score and `null` otherwise. `examScore` is the exam score exactly as recorded, while the two averages are rounded in the same way as the final percentage.

Names are display names such as `"Okafor, Grace"`, already formatted by the API as family name, comma, given names. They are used for ordering rows and for display only. Ids are unique within the input; two different students never share an id, although two students may share a name.

The types are shared with the front end through the `grading` package, so field names must not be changed. New optional fields may be added in future versions; implementations should ignore any field they do not use.

Arrays may be empty, and a student may have scores in some components and none in others, especially early in the term.
