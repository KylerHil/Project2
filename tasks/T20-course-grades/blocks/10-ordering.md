## Row order

The rows returned by `courseGrades` are sorted by `finalPercent`, highest first. The comparison uses the rounded final percentage that appears in the row, so two students whose weighted results round to the same value are treated as tied, even if their unrounded results differ slightly.

Ties are broken by `name` in ascending order, using a plain string comparison of the names (the ordinary `<` and `>` operators on strings), not a locale-aware comparison. Plain comparison is used so that the order is identical on the API servers, the batch servers and the developers' laptops, which do not all have the same locale data installed. If two tied students also have exactly the same name, the tie is broken by `studentId` in ascending order, again with plain string comparison. Because ids are unique, this gives a complete and deterministic order.

The order of the input array has no effect on the output order. The API loads students in roster order, which depends on when each student registered, and the report card file must not depend on that. Instructors print the sorted file to review the distribution of grades before submitting them, and the registrar compares files from successive runs line by line, so any unstable ordering would show up as spurious differences.

Only enrolled students appear in the sorted output; students who are not graded are removed before sorting, not after. Sorting must not change the contents of any row.

The front end may re-sort the rows by name or by any component for display, but the report card exporter and the registrar sync write the rows exactly in the order they are returned. Implementations must therefore return a new array in this order rather than relying on callers to sort it.

The tie rules apply to every pair of rows with an equal rounded final percentage, not only to rows that are adjacent in the input.
