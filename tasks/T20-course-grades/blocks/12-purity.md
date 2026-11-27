## Purity

`courseGrades` is a pure function. It must not modify the `students` array, any `Student` object, the `quizzes` or `assignments` arrays inside a student, or the `weights` object. This matters in practice: the API caches the loaded roster for a few seconds and passes the same objects to several calls, and the gradebook page passes objects that are also bound to the editable table on screen. A sorted or shortened score array would show up immediately as reordered or missing columns in the instructor's view.

If an implementation needs a sorted or filtered copy of any array, it must make a copy first, for example with the spread operator or `slice()`, and work on the copy. Tests pass frozen objects and frozen arrays to `courseGrades`, so any attempt to sort, push, splice or assign in place will throw a `TypeError` in strict mode and fail the test.

The function has no side effects. It does not log, write files, call the network, read environment variables, read the current date or time, or keep any module-level state between calls. Calling it twice with the same input must give equal output. Each call returns a newly created array of newly created row objects; returning the same array object twice or reusing a row object across calls would let one caller's changes leak into another caller's data.

The rows contain copies of plain values only. `studentId` and `name` are strings copied from the student, and the numeric fields are numbers or `null`. Rows never hold references to the input arrays.

Keeping the function pure is also what allows the gradebook page to compute running grades in the browser while the instructor types, using the same package as the server, without any risk of the two disagreeing.

Reviewers treat any in-place modification of inputs in this package as a blocking issue, however convenient it looks.
