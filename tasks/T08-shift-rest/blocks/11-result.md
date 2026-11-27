## Result

`canAssignShift` returns an object with two fields:

- `reasons`: an array of reason codes, one for each rule that the assignment breaks;
- `ok`: `true` when `reasons` is empty, and `false` otherwise.

The two fields must always agree. Callers check `ok` to decide whether to make the assignment, and show `reasons` to the manager when it is `false`. An `ok` of `true` with reasons, or `false` without reasons, has caused confusing messages on the roster board in the past and is treated as a bug.

Reason codes are fixed uppercase strings, listed with each rule, such as `"ROLE_MISMATCH"`, `"OVERLAP"`, `"UNAVAILABLE"` and `"WEEKLY_LIMIT"`. The roster board and the staff app translate them into friendly text, and the gap filler groups rejected candidates by code in its diagnostic report, so codes must be spelled exactly and must not carry extra text such as shift ids or times.

Each code appears at most once, even when the underlying problem occurs several times, for example when the candidate overlaps three active shifts. The order of codes in the array is not significant. The roster board sorts reasons by its own priority, and tests sort them before comparing.

Apart from the invalid-shift case, which returns a single reason immediately, every rule is evaluated and every broken rule adds its reason. Managers asked for this explicitly: when an assignment is refused, they want the full list of problems at once so that they can decide whether to fix the roster or choose a different worker.

The result must be a fresh plain object with a fresh array each time. Do not return a shared constant for the positive case, because some callers append their own warnings to `reasons` before displaying them, and a shared array would leak those warnings into later results.
