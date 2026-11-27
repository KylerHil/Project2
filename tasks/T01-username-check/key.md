## Matching against existing usernames

A candidate counts as taken when it matches any entry in `taken` once both are compared case-insensitively and with every period removed. For example, `John.Smith`, `johnsmith` and `j.ohn.smith` all collide with an existing `JohnSmith`, and the result code is `TAKEN`. Only periods are removed for this comparison: underscores and hyphens still count, so `john_smith` does not match an existing `johnsmith`.
