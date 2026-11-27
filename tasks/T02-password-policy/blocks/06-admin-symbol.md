## Symbols for admin accounts

Admin passwords must also contain at least one symbol. When the context's `role` is `"admin"` and the candidate contains no symbol, the result includes `NO_SYMBOL`. Member passwords have no symbol requirement, so `NO_SYMBOL` is never reported for a member, whatever the candidate looks like.

A symbol is any character that is not a letter, not an ASCII digit and not whitespace. Letters here have the same meaning as in the letter rule: any Unicode letter. Whitespace means any character matched by `\s` in a regular expression with the `u` flag, which includes the ordinary space, tabs and non-breaking spaces. Everything else is a symbol: punctuation such as `!`, `?`, `-` and `_`, currency signs such as `$`, `€` and `£`, mathematical signs, emoji, and digits from other scripts. A single symbol anywhere in the candidate satisfies the rule.

Spaces deliberately do not count as symbols. Many admins use passphrases of several words separated by spaces, and the security team wanted those passphrases to include at least one character that is not a space, a letter or a digit. A passphrase such as `Harbour 7 Ledger` is fine for a member but needs one more character, such as a hyphen or an exclamation mark, before it can be used on an admin account.

The symbol rule is evaluated together with every other rule. An admin candidate can produce `NO_SYMBOL` alongside `TOO_SHORT`, `NO_DIGIT` and any other code that applies. The role does not change any rule other than the minimum length and this symbol requirement.

When a member is promoted to admin, the identity service does not re-check the existing password, because it only stores a hash. Instead, the promotion flow asks the user to set a new password, which goes through `checkPassword` with the admin role. This is the only place where the role changes the policy for an existing user.
