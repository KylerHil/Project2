## Purity and side effects

`checkUsername` is a pure function. Given the same `name` and the same contents of `taken`, it always returns the same result. It does not read the clock, generate random numbers, read environment variables, write logs, read or write files, or make network or database calls. It keeps no state between calls: no module-level caches, no memoization of earlier results, and no counters.

The function must not modify its arguments. Strings are immutable in JavaScript, so the only real risk is the `taken` array, which callers may pass as a frozen array or as an array shared with other code. Sorting it, deduplicating it in place or appending to it would corrupt the caller's data and is not allowed. Creating a new array or a `Set` derived from the input is fine if an implementation needs one.

Purity matters for several reasons. The signup form calls the API on every keystroke, and requests can arrive out of order; a pure function makes it safe for the API layer to drop stale responses without worrying about hidden state. The migration script runs the check for thousands of names in a loop and relies on each answer being independent of the previous ones. The tests construct inputs directly and assert on the result, with no setup or teardown, which only works if the function has no side effects.

If you need to debug the function, use a debugger or a temporary test, not a `console.log` call left in the code. Logging usernames is also a privacy concern: logs are retained longer than account data, and the privacy policy promises that a deleted member's username disappears from Fernpost systems after the grace period.

Constant data such as the list of reserved words may live at module level, because it never changes while the process runs. Anything derived from the arguments must be created inside the function call and discarded when it returns.
