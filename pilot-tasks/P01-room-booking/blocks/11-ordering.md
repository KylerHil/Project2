## Ordering

The `existing` list is not sorted by room, start, or any other field, and may contain thousands of appointments. The endpoint loads appointments with a query that returns them in storage order, which is roughly the order they were created but is not guaranteed even to be that. The import job appends records as it goes, and the consistency report loads data from a backup snapshot whose order is different again. Implementations must not assume any order.

In particular, an implementation must not stop scanning early on the assumption that later records start later, must not use binary search on the raw list, and must not assume that appointments for the same room are next to each other. Any of those shortcuts would work on some test data and fail on production data, which is the worst kind of bug to track down. If an implementation needs order for some reason, it must sort a copy, never the array it was given.

Sorting is not required; a single pass over the list is fast enough for the sizes involved. The decision for a candidate depends only on the candidate and on each existing appointment considered individually, so a simple loop that checks every existing appointment and returns `false` as soon as one of them stands in the way is the expected shape of the solution. Reviewers prefer that shape because it is easy to read and obviously correct.

The result must also not depend on the order of the list. Shuffling the existing appointments must never change whether a candidate can be booked. This property is checked in the consistency report, which re-runs the check on stored data loaded in a different order and alerts when any answer changes. It has caught two bugs in the past, both of which came from code that kept a running "latest end time" across different rooms.

Duplicate entries do not occur, because ids are unique, so there is no need to deduplicate the list before scanning it.
