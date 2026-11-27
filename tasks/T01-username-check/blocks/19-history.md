## Change history

- **v1.0** (launch): usernames of 3 to 30 characters, letters, digits and underscores only, checked against the taken list by the signup form. The check lived in two places, the front end and the API, and they disagreed on several edge cases.
- **v1.1**: moved the rules into the shared `checkUsername` function. The front end now calls the API for every check instead of repeating the rules in the browser.
- **v1.2**: added the reserved words after an account named `Support` sent members a fake "verify your seed order" message. The list started with five words and has grown to fourteen.
- **v1.3**: allowed periods and hyphens as separators, at the request of societies that wanted names like `north-allotments`. Introduced the rule against adjacent separators at the same time, after the trust and safety team reviewed the look-alike risk.
- **v1.4**: reduced the maximum length from 30 to 20 characters so that names fit on printed seed labels. Existing longer names were kept and still appear in the taken list.
- **v1.5**: added the start and end character rules and the `INVALID_START` and `INVALID_END` codes. Before this release, both cases were reported as `INVALID_CHARACTERS`, which confused members because every character in their name was individually allowed.
- **v1.6**: changed the return type from a bare code string to the `UsernameResult` object with the `available` flag, for the benefit of older callers that only need a yes or no answer.
- **v1.7**: documented the order of checks as part of the contract and added tests for it, after the migration summary incident.
- **v1.8** (current): added `null` and `undefined` to the reserved words after the digest email incident, and changed the rename flow so that the caller removes the member's own current name from the taken list.

Older behaviour is not preserved behind flags. When the rules change, all callers move to the new rules at once, and accounts registered under older rules keep their names.
