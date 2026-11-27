## Ordering of the report

The rows of the report are sorted so that the busiest endpoints appear first. Rows are ordered by `count` in descending order: the endpoint with the most included samples is the first element of the returned array. When two or more endpoints have the same `count`, they are ordered by their `endpoint` key in ascending order, using plain string comparison by UTF-16 code units, as JavaScript's `<` operator does for strings. Locale-aware comparison such as `localeCompare` must not be used, because its results differ between the server and some developer machines.

Because endpoint keys are unique within a report, this ordering is total, and the same batch always produces the rows in exactly the same order. The dashboard and the weekly review both rely on that: the dashboard shows the first twenty rows on its overview page, and the weekly review diffs consecutive reports line by line.

The code-unit comparison means that upper-case letters sort before lower-case letters, so `GET /Docs` comes before `GET /docs` when their counts are equal, and `DELETE` endpoints come before `GET` endpoints with the same count. This is expected and matches how the gateway configuration page lists endpoints.

The ordering of rows has nothing to do with the order in which endpoints first appear in the input, the order of samples within the batch, or the size of any duration. An implementation that groups samples in a map and returns the map's entries in insertion order is not correct on its own; the rows must be sorted as described before they are returned.

Callers never re-sort the report. Some of them take a prefix of the array, for example the paging rules only look at the first fifty rows to keep their evaluation cheap, so a wrong order can hide a slow endpoint from on-call engineers entirely. An empty report trivially satisfies the ordering, and a report with a single row needs no tie-breaking at all. The sort is applied once, after all rows are built.
