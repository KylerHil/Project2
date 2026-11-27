## Error handling

`courseGrades` never throws for inputs that match the declared types. Input validation happens earlier: the CSV import checks file structure and value ranges, the gradebook page restricts what can be typed into each cell, and the API rejects malformed requests before any grading code runs. By the time the data reaches this function it is trusted, and the function does not repeat those checks.

An empty `students` array is valid and produces an empty array. A section in which every student has withdrawn or is auditing also produces an empty array. Both cases happen in real data, for example for a cancelled section that still has roster history, and callers handle an empty result without special treatment.

A student whose arrays are all empty and whose exam is `null` is still a valid enrolled student. Such students appear in the output with every component field set to `null`, a final percentage of zero and an F, as the weights rules require. They are not skipped, because advisors rely on seeing them on the at-risk report early in the term.

Weights may all be zero for a freshly created section whose syllabus settings have not been filled in. This is not an error either. Every enrolled student then has a total weight of zero and is reported with a final percentage of zero and an F, and the gradebook page shows a banner asking the instructor to complete the settings.

The function must not catch and hide errors from its own logic. If something unexpected does go wrong, it should surface as an ordinary exception so that it is reported by the API's error tracking rather than turning into a silently wrong grade on a transcript. Silent wrong grades are considered far worse than a visible failure.

Error messages are never shown to students; the API replaces them with a generic message and a support reference number.
