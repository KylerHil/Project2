## Performance

The live feedback endpoint calls `checkPassword` every time the user pauses typing in a password field, which is several times per password change. The signup, reset and invitation handlers call it once more on submit. At peak, during the last week of each tax quarter when many businesses sign up and many users reset forgotten passwords, the identity service handles a few hundred policy checks per second across all instances.

Each call works on a short string: at most 128 characters for any candidate that can be accepted, and the function only needs a handful of passes over it. A straightforward implementation that checks each rule separately, with a regular expression or a simple loop per rule, takes a few microseconds per call. There is no need to combine rules into a single pass or to use clever data structures, and reviewers prefer one clear check per rule over a combined loop that is harder to read.

Candidates longer than 128 characters can still reach the function, because the live feedback endpoint accepts bodies of up to 4 kilobytes. The function must still return the full list of codes for such candidates, not stop at `TOO_LONG`, but it should not do anything slower than linear work in the length of the candidate. In particular, avoid comparing every pair of positions in the candidate, and avoid regular expressions with nested quantifiers.

The common password list is small, so checking it with a `Set` built once at module level, or with a simple array lookup, is equally fine. Do not load the list lazily from disk, and do not cache results of earlier calls: caching would mean keeping plaintext passwords in memory between requests, which the purity rules forbid.

The performance budget for one call is one millisecond at the 99th percentile on the production instances. The current implementation uses less than a hundredth of that, so performance is not expected to influence any design decision for this function.
