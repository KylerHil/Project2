## Horizon

Some schedules could, in principle, require the function to look an unreasonable distance into the future. A schedule whose skip dates happen to cover many of its occurrences, combined with a large count, would make the function step through a very long run of months before it finishes, and bugs in callers have occasionally asked for counts in the millions.

To keep every call bounded, the function examines at most 1,200 candidate months, counting the first candidate month as the first of them. After the 1,200th candidate month has been examined, the function stops and returns the occurrences found so far, even if there are fewer than `count`. With an interval of 1 this is one hundred years of monthly invoices, far beyond any real contract.

The horizon is measured in candidate months, not in calendar months, so a schedule with an interval of 12 can still produce up to 1,200 yearly occurrences in principle. In practice the nightly job never asks for more than 24 occurrences and the forecast never more than 60, so the horizon is only a safety net.

Reaching the horizon is not an error. The function does not throw, log or return any indication that the horizon was reached. A caller that receives fewer dates than it asked for, from a schedule without an end date, can infer that the horizon was reached, but in practice no caller needs to.

The horizon also guarantees that every call terminates quickly for any valid input, which matters for the public API, where a single slow request can hold up a worker process for other customers. The constant should be defined once, with a descriptive name such as `MAX_CANDIDATE_MONTHS`, at the top of the module, and the loop over candidate months should be bounded by it directly, rather than relying on the count or the end date alone to stop the loop.
