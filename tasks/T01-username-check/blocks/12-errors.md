## Error handling

`checkUsername` never throws for inputs that match the declared types. Every string is a valid candidate, including the empty string, strings with only spaces, very long strings, and strings with characters from any script. Each of these produces one of the documented codes. Likewise, every array of strings is a valid taken list, including an empty array and arrays whose entries are empty strings or would themselves fail the username rules.

The function does not validate the types of its arguments at runtime. TypeScript callers are checked at compile time, and the one JavaScript caller, a legacy admin script, was rewritten in TypeScript last year. If someone passes `undefined` or a number, the behaviour is undefined and the function may throw; adding defensive checks for that case only makes the code longer without helping any real caller.

The result codes are not errors in the exception sense. A `TAKEN` or `TOO_SHORT` result is a normal outcome, and the API layer returns it with a 200 status code. Exceptions are reserved for real failures in the surrounding code, such as the database query for the taken list timing out, and that happens before `checkUsername` is called.

Do not catch exceptions inside the function to turn them into a code, and do not add a generic `"ERROR"` or `"UNKNOWN"` code. If the function can throw for a valid input, that is a bug to fix, not a case to paper over. The monitoring team has an alert on uncaught exceptions in the signup service, and a single unexpected exception from this function once paged the on-call engineer at three in the morning because of a regular expression that misbehaved on an unusual input.

When writing regular expressions for the checks, prefer simple ones without nested quantifiers. The candidate comes straight from user input, and a pathological pattern could make a long string take seconds to check, which would block the API worker for every other request.
