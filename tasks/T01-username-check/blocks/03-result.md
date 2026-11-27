## Result format

`checkUsername` returns a `UsernameResult` object with exactly two fields: `available` and `code`. The `code` is one of the members of the `UsernameCode` union, and `available` is `true` exactly when `code` is `"OK"`. For every other code, `available` is `false`. The two fields always agree; callers are allowed to look at either one, and some older callers only read `available`.

The function reports one code per call, never a list. When a candidate has several problems at once, only the first problem according to the documented check order is reported. This keeps the signup form simple: it shows one short message at a time, and the member fixes problems one by one. The migration script also relies on a single code per name because it groups rejected names by code in its summary report.

The codes are:

- `OK`: the candidate passes every rule and may be registered.
- `TOO_SHORT`: the candidate has fewer characters than the minimum length.
- `TOO_LONG`: the candidate has more characters than the maximum length.
- `INVALID_CHARACTERS`: the candidate contains at least one character that is not allowed anywhere in a username.
- `INVALID_START`: the first character is allowed in usernames but not as a first character.
- `INVALID_END`: the last character is allowed in usernames but not as a last character.
- `CONSECUTIVE_SEPARATORS`: two separators appear next to each other.
- `RESERVED`: the candidate is one of the reserved words.
- `TAKEN`: the candidate collides with an existing account in the taken list.

Do not add extra fields such as a message, a list of all problems, or a suggested alternative. The front end owns wording, and the suggestion service is a separate component. Returning a fresh object on each call is fine; callers never compare results by identity. The result object must be a plain object, not a class instance, because the API layer serializes it directly to JSON for the signup form.
