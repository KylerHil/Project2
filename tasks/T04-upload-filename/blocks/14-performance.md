## Performance

The function runs once per upload on the server and once in the browser before the upload starts. On the server, the busiest hour of the month is the evening of the first, when tenants upload proof of rent payment and staff upload monthly ledgers. At that time the upload gateway handles about forty uploads per second across all instances. The bulk import tool can push several thousand files through the function in a single run when a new management company joins and migrates its archive.

Each call looks at one short name, one short MIME type and one number. A straightforward implementation that checks each rule separately, with a few string operations and at most one small regular expression per rule, runs in microseconds. There is no need to combine rules into a single pass over the name, and reviewers prefer one clear check per rule.

Names much longer than the limit still reach the function, because the gateway accepts metadata of up to 8 KiB. The function must still check every rule for such names and report every applicable code, not stop at `NAME_TOO_LONG`. All checks should do work that grows linearly with the length of the name. Avoid checks that compare every pair of positions or that build many substrings in a loop.

Do not cache results between calls. Most uploads have unique names, so a cache would mostly miss, and it would keep personal data in memory longer than necessary.

The lookup tables for allowed types and the forbidden characters are small and fixed, so building them once at module level is the only preparation needed. Do not load them lazily from disk or from a remote configuration service; the function is also bundled into the tenant portal, where neither is available. The performance budget for one call is a tenth of a millisecond at the 99th percentile on the gateway, which the current implementation meets with a large margin.
