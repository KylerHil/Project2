## Error handling

`checkPassword` never throws for inputs that match the declared types. Every string is a valid candidate, including the empty string, strings made only of whitespace, very long strings, strings with characters from any script, and strings containing unpaired surrogate code units, which some old Android keyboards produce. Each of these produces an array of codes and never an exception.

The context is likewise always accepted as long as it matches the `PasswordContext` type. An empty username, an email without a local part, or an email that unexpectedly contains no `@` must not cause an exception. If the email has no `@`, the whole email is treated as its local part. These cases do not occur through the normal flows, because the username and email are validated before the password, but the function has to be robust to them because several internal scripts build contexts by hand.

Policy problems are not errors in the exception sense. A candidate that breaks every rule is an ordinary input, and the function reports it through the returned codes. The API returns those codes with a 200 status code, and the front end displays them. Exceptions are reserved for real failures in surrounding code, such as the account lookup failing in the reset flow.

The function does not validate argument types at runtime. TypeScript checks every caller at compile time, and adding defensive checks for `null` or numbers would only make the function longer. If a caller passes something outside the declared types, the behaviour is undefined.

Do not catch exceptions inside the function to turn them into a code, and do not add a generic code such as `"INVALID"` or `"UNKNOWN"`. If a valid input can make the function throw, that is a bug. Write regular expressions so that they cannot take a long time on unusual input; the candidate is attacker-controlled, and a regular expression with nested quantifiers could block an API worker for seconds on a carefully chosen 128-character string.
