## Common passwords

A password must not be one of the common passwords built into the module. If the candidate, converted to lowercase, is exactly equal to an entry in the list, the result includes `COMMON_PASSWORD`. This is a whole-password comparison. A candidate that merely contains a common password as part of a longer string, such as `password1-for-harbour`, is not rejected by this rule.

The list is:

`password`, `password1`, `password123`, `qwerty123`, `qwertyuiop`, `letmein`, `welcome1`, `welcome123`, `iloveyou`, `admin123`, `changeme`, `ledgerly`, `ledgerly2024`, `summer2024`, `123456789`, `1q2w3e4r5t`.

All entries are stored in lowercase. Comparing the lowercased candidate against them means `Password123` and `PASSWORD123` are both rejected. No other transformation is applied: spaces, separators and digits are compared as they are.

The common password check is independent of the other rules. Several entries are shorter than the minimum length, so a candidate such as `ledgerly` produces `COMMON_PASSWORD` together with `TOO_SHORT` and `NO_DIGIT`. That is intended: the front end shows all three, and the common password message is the one that explains to the user why simply adding a digit is not enough.

The list is deliberately short and lives in the source code. It is not a breach database. The reset and signup flows separately check every accepted password against a large external breach corpus using a privacy-preserving range query, but that happens outside this function and only after `checkPassword` returns an empty array. The built-in list exists to give instant feedback for the most obvious choices, including the product name, which support staff saw again and again in password reset tickets.

Changes to the list go through the security team. Each new entry needs a test and a short note in the change history explaining where it came from.
