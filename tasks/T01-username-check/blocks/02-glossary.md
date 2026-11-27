## Glossary

- **Username**: the public handle a member chooses at signup. It is shown on every post and forms part of the profile address. Members may change it later through the rename flow, subject to the same rules.
- **Candidate**: the username being checked, passed to `checkUsername` as `name`. It is the raw string from the form or the import file. Callers do not trim it, change its case, or clean it up in any other way before the call.
- **Taken list**: the `taken` argument. It holds the usernames of every existing account, including suspended and deactivated accounts, because their profile addresses still resolve to a "this account is unavailable" page and must not be handed to someone else.
- **Separator**: one of the three punctuation characters allowed in a username: period (`.`), underscore (`_`) and hyphen (`-`). Separators exist so that members can split words in a readable way, as in `seed_library` or `north-allotments`.
- **Reserved word**: a name that Fernpost keeps for itself, such as names that could be mistaken for staff or for parts of the site.
- **Result code**: the single string in the result that tells the caller what happened. `OK` means the candidate may be registered. Every other code names the first problem found.
- **Availability indicator**: the small badge next to the username field on the signup form that turns green or shows a short message while the member types.
- **Partner society**: an allotment association whose existing member list is imported into Fernpost when it joins the platform. Imported members go through the same username check as everybody else.
- **Rename**: the account settings flow that lets an existing member pick a new username. It calls the same function, with the member's current username removed from the taken list by the caller.

These terms are used consistently in the code, in the tests and in this document. When adding new terms to the code, add them here as well so that support staff and new engineers share the same vocabulary.
