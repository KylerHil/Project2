## Out of scope

Several related features are deliberately not part of `toCamelPayload`. Implementations must not add them, even as optional behaviour.

**The reverse direction.** Converting camelCase keys in client request bodies back to snake_case for the booking system is done by a separate function in the request adaptation step. It has its own rules, including a list of fields that the booking system expects in a non-standard spelling, and it is maintained alongside the booking-system client. `toCamelPayload` only handles responses.

**PascalCase and kebab-case.** The function converts only from snake_case to camelCase. It does not produce PascalCase, does not handle hyphenated keys specially, and does not convert keys written with spaces. A key such as `seat-map` contains no underscore and is returned unchanged.

**Acronym handling.** There is no list of acronyms that should be fully capitalised. `vat_id` becomes `vatId`, never `vatID`. A configurable acronym list was discussed and rejected, because it would make key names depend on configuration and would turn the simple rule into a lookup that app developers would need to consult.

**Value conversion.** As stated with the value rules, no value is ever changed. Dates are not parsed, numbers are not formatted, and enumeration strings are not converted.

**Schema validation.** The function does not check that a payload matches the expected shape for its endpoint. That is the job of the contract tests, which run outside the request path.

**Filtering.** The function does not remove fields, not even internal ones, and does not add fields. If a field should not reach the clients, the gateway's per-endpoint field filter removes it after conversion.

**Streaming.** Large payloads are converted in memory as a whole. A streaming converter was considered for the timetable endpoint and postponed, since the in-memory approach is well within the performance budget.
