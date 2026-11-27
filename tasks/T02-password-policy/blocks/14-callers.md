## Callers

Four flows call `checkPassword`.

**Signup.** A new business owner fills in the signup form with a business name, a username, an email address and a password. After the username and email pass their own checks, the handler calls `checkPassword` with the admin role, because the first account of every business is its admin. If the result is empty, the password is hashed, the account is created, and a verification email is sent.

**Password reset.** A user who forgot their password receives a reset link by email. The reset page asks for a new password twice. The handler checks that both copies are identical, loads the account to build the context, and calls `checkPassword`. If the result is empty, the handler also checks the new password against the external breach corpus and against the account's last five password hashes before saving it.

**Invitation.** An admin invites a new team member by email and chooses their role. When the invitee opens the link, they pick a username and a password. The handler builds the context from the chosen username, the invited email address and the role chosen by the admin, then calls `checkPassword`.

**Live feedback.** While a user types in any of the password fields above, the front end sends the current value and the relevant context fields to `POST /identity/password-policy` after a 300 millisecond pause. The endpoint calls `checkPassword` and returns the array unchanged. The front end shows each code as a line in a checklist, crossed out when it no longer applies. This endpoint is advisory; the submit handlers always run the check again.

All four flows pass the candidate exactly as typed. None of them trims, lowercases or otherwise changes it. They also share one rule: a password is saved only if the most recent call to `checkPassword` for it returned an empty array.
