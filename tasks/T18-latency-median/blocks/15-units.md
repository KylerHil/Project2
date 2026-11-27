## Units and precision

All durations in this package are milliseconds, both in the input and in the output. The gateway measures durations with a monotonic clock in nanoseconds, and the collector converts them to milliseconds as floating-point numbers, so a typical value looks like `42.318`. There is no other unit anywhere in the API; fields are named with an `Ms` suffix to make that obvious at every call site.

The statistics in the report keep full precision. `minMs`, `maxMs` and `medianMs` are not rounded, truncated or formatted by `latencyReport`, and `count` is a plain number, not a string. Presentation is the job of each consumer: the dashboard rounds to one decimal place for display, the weekly review rounds to whole milliseconds in its spreadsheet, and the paging rules compare unrounded values against their thresholds. If this function rounded its output, those consumers would round twice and the paging rules would become less accurate.

Comparisons between durations use ordinary numeric comparison. Sorting durations must use a numeric comparator; JavaScript's default `Array.prototype.sort` compares values as strings, which would place `100` before `9` and silently produce wrong statistics. This mistake was made in an early prototype of the dashboard and went unnoticed for several weeks because most endpoints had durations of similar magnitude.

Floating-point arithmetic is acceptable everywhere in the package. Durations are far below the range where precision becomes a concern, and the platform team does not require any decimal or fixed-point library. Values reported in the output must still be exactly the numbers produced by the defined calculation, so that a test can compare them with deep equality.

Time zones, dates and calendar concerns never appear in this function. The window boundaries are handled by the collector and the scheduler, and samples carry no timestamps. Durations are never converted to seconds or microseconds anywhere in this module.
