## Result order and count

`expandMonthly` returns at most `count` occurrence dates, as an array of `"YYYY-MM-DD"` strings in strictly increasing order. Each candidate month produces at most one occurrence, and since candidate months are visited in increasing order, the occurrences come out sorted without any further work. Sorting the result afterwards is unnecessary, and so is removing duplicates, because none can arise.

The function returns the first `count` occurrences of the schedule, starting from the beginning of the schedule. There is no way to ask for occurrences starting from a later date; callers that want only future dates, such as the nightly invoicing job, ask for enough occurrences and filter the result themselves. A count of 0 returns an empty array without examining the schedule.

The result is shorter than `count` only when the schedule stops early, either because the next occurrence would fall after the end date or because the horizon has been reached. In every other case it has exactly `count` entries.

The array is always newly created by the call. Callers are free to modify it, and the forecast job does, appending occurrences from other schedules before sorting the combined list. The function must therefore never return an array that it keeps a reference to, such as a cached result.

The function does not return anything else: no explanation of which months were skipped, no indication of whether the result was cut short by the end date or by the horizon, and no metadata about the schedule. The schedule editor derives all of the explanations it shows from the rule and the returned dates. If more detailed output is needed in future, it will be added as a separate function that shares helpers with this one, so that the output of `expandMonthly` stays a plain list of dates that existing callers understand.
