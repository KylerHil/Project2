## The context object

The second argument, `context`, is a `PasswordContext` with three fields: `username`, `email` and `role`. It always describes the account the password is for, not the user who is making the change. In most flows these are the same person, but in the invitation flow an admin creates an account for a new team member, and the context then describes the new member's account.

The `username` is the login name as stored, which is always lowercase. The `email` is the account's email address as stored, which may contain uppercase letters because Ledgerly keeps whatever the user typed for display purposes. The `role` is either `"member"` or `"admin"`. There are no other roles in the identity service; the "accountant" label shown in the product is a member account with an extra flag that the password policy does not care about.

In the signup flow, the account does not exist yet. The signup handler builds the context from the form fields, after the username and email have passed their own validation, and always uses the `"admin"` role, because the first account of a new business is its owner. In the reset flow, the handler loads the stored account and builds the context from it. In the invitation flow, the role is the one chosen by the inviting admin.

The function must treat the context as read-only. It must not modify any of its fields, add fields to it, or keep a reference to it after returning. The context object is sometimes frozen by callers, and in the reset flow the same object is later passed to the audit logger, which would record any change.

Fields of the context may be short or unusual: a username can be as short as two characters, and the local part of an email can be a single letter. The rules that use these fields explain how such values are handled. The context never contains the old password, its hash, or any previous passwords. Reuse of old passwords is checked by the reset flow after the policy check, using the stored hashes.
