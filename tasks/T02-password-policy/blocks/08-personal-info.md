## Username and email in the password

A password must not contain the account's username or the local part of its email address. If the candidate contains the username, ignoring letter case, the result includes `CONTAINS_USERNAME`. If it contains the email local part, ignoring letter case, the result includes `CONTAINS_EMAIL`. Containing means appearing anywhere as a contiguous substring: at the start, in the middle, or at the end.

The email local part is everything before the first `@` in the context's `email`. Email addresses reaching this function have already been validated by the signup form and always contain exactly one `@`. The domain part is not checked; many staff at the same business share a domain, and rejecting the business name everywhere would be too strict. For example, with the email `maria.brennan@harbourbakery.com`, a password containing `maria.brennan` is rejected, while one containing only `harbour` or `brennan` is not affected by this rule.

Short values are ignored. If the username has fewer than 3 characters, the username rule does not apply at all. The same is true for an email local part with fewer than 3 characters. Very short values would match by accident far too often; a username such as `al` appears inside ordinary words like `royal` and `ledger-total`. Character counts for these values use code points, the same way as the length rule.

Both comparisons ignore letter case in both directions. `MBrennan2024x` contains the username `mbrennan`. Use `toLowerCase` on both strings before comparing. No other transformation is applied to either side: separators such as periods are compared as they are, so `mariabrennan` does not contain `maria.brennan`.

These rules exist because the first thing an attacker tries against a known account is the username or email with a few digits added. They are the two most common patterns in the security team's analysis of credential-stuffing attempts against Ledgerly.
