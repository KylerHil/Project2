## Error handling

`canBook` never throws for inputs that match the declared types. Returning `false` is the only way to refuse a candidate, and callers do not wrap the call in `try`/`catch`. An exception escaping from the function would abort the whole nightly import, which processes thousands of records in one run, so robustness matters more than reporting detailed reasons.

An empty `existing` list is valid and means every valid candidate can be booked. This happens when a new site goes live, when a test constructs a minimal scenario, and occasionally when the endpoint loads appointments for a room range that has nothing scheduled yet. A candidate with an invalid range is still refused when the list is empty, because the range check does not depend on other appointments.

Callers are responsible for type validation of form input before calling this function. The endpoint parses the request body with a schema validator and rejects malformed requests with a `400` response before `canBook` is reached. The import job validates each legacy record in its own adapter and sends unparseable records straight to the review queue. As a result, `canBook` may assume that every field has the declared type: ids and room ids are strings, times are safe integers, and status is one of the three literals. It should not add defensive checks for `null`, `undefined`, strings in numeric fields or unknown statuses; such checks only add noise and are never exercised.

Existing appointments that look odd but match the declared types, such as a record with an empty string as its room id or a record in a room nobody has heard of, are evaluated normally. They are not errors from the function's point of view. The consistency report is the place where suspicious stored data is flagged for humans.

There are no warnings and no partial results. The caller gets `true` or `false`, and the meaning of each is fixed: `true` means the candidate may be saved as it is, and `false` means it may not.
