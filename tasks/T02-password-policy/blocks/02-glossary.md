## Glossary

- **Account**: a single login to Ledgerly. One business usually has several accounts: the owner, a bookkeeper, and often an outside accountant.
- **Member**: an account with the ordinary role. Members can record transactions, run reports and prepare returns, but cannot change billing, connect new bank accounts, or invite other users.
- **Admin**: an account with the admin role. Admins can do everything a member can, plus connect bank accounts, approve payroll runs, and manage other users. Every business has at least one admin, normally the owner.
- **Candidate password**: the password being checked, passed to `checkPassword` as `password`. It is the exact string the user typed, with nothing trimmed or normalized.
- **Context**: the `PasswordContext` object passed with the candidate. It describes the account the password is for: its username, its email address and its role.
- **Username**: the short login name chosen at signup, such as `mbrennan`. Usernames are case-insensitive for sign-in and are stored in lowercase.
- **Email local part**: the part of an email address before the `@` sign. For `maria.brennan@harbourbakery.com`, the local part is `maria.brennan`.
- **Policy error**: one of the string codes returned by `checkPassword`. Each code is written in upper case with underscores and names one rule that the candidate breaks.
- **Common password list**: a short list of passwords that are known to be used very often, built into the module.
- **Symbol**: any character that is not a letter, not a digit, and not whitespace. Punctuation marks such as `!`, `#` and `-` are symbols, and so are currency signs such as `£`.

The same terms are used in the code, the tests, the API documentation and the support team's help articles. If you add a new rule that needs a new term, add it here first, so support staff can explain the rule to customers in the same words.
