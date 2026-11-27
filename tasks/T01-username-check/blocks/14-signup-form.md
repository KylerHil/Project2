## Signup form and availability indicator

The signup form has a username field with an availability indicator next to it. As the member types, the front end waits 250 milliseconds after the last keystroke and then calls `GET /signup/username-check?name=...`. The API handler loads the taken list, calls `checkUsername`, and returns the result object as JSON without changing it.

The front end maps each code to a short message and a colour. `OK` shows a green tick and "Available". The shape codes show an amber message explaining the rule, for example "Use 3 to 20 characters" for both length codes, or "Start with a letter" for `INVALID_START`. `RESERVED` and `TAKEN` show a red cross and "That name isn't available", and the form then calls the suggestion service to offer three alternatives. The suggestion service is a separate component and calls `checkUsername` itself for each suggestion it generates, so it never suggests a name that the signup service would refuse.

When the member submits the form, the submit handler calls `checkUsername` again with a freshly loaded taken list. This second call is the one that matters: the indicator is only a convenience, and another member may have registered the same name in the meantime. If the submit-time check returns anything other than `OK`, the account is not created and the form shows the same message as the indicator would.

The final insert into the `accounts` table also runs inside a transaction with its own duplicate protection maintained by the database team. That protection is a safety net for races between two simultaneous submissions; it is not a replacement for this function and is not visible to it. Members should never see a raw database error. If they do, it means the function returned `OK` for a name that the database refused, and that is treated as a bug in the signup service.

The form never sends a name to the API with whitespace trimmed or letter case changed. What the member typed is what gets checked and, if accepted, stored.
