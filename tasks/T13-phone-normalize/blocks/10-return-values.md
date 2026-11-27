## Return values and failures

The function returns a `string` in E.164 form when it can determine the number with certainty, and `null` in every other situation. It never throws for any string input, it never returns `undefined`, and it never returns an empty string. Callers check the result with a strict `=== null` comparison, and the type in the signature reflects that.

A successful result always matches the pattern of a plus sign followed by between eight and fifteen digits, and the digits always begin with one of the calling codes in the country table. Tests assert this pattern on every successful result, so a stray separator, a doubled plus sign or a leftover trunk prefix in the output will be caught.

The function does not return an error code or a reason for the failure. We considered returning a discriminated union with reasons such as "too short" or "unsupported country", and decided against it for the first version. The reasons would only be shown in internal dashboards, the callers would need to handle every variant, and the e-mail fallback is the same for all of them. If we ever need reasons, a separate diagnostic function will be added next to this one rather than changing the signature of `normalizePhone`.

The function must be total over its inputs: for any pair of strings it terminates quickly with a string or `null`. Inputs that are very long, such as a whole paragraph pasted into the phone field, simply fail the character or length checks and return `null`. There must be no recursion and no regular expression with catastrophic backtracking, since the input is attacker-controlled in the sense that any shopper can type anything into a checkout form.

Normalisation is idempotent. Passing the result of a successful call back into the function, with any supported default country, returns the same string. The deduplication job relies on this when it re-normalises stored numbers after a change to the country table, and the test suite checks it for every successful example.
