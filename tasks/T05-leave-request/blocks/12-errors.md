## Error reporting

`validateLeaveRequest` returns an array of `LeaveError` objects. An empty array means the request passed every rule. The function never returns `null` or `undefined`, and it never throws for inputs that match the declared types, including date strings that are not real dates.

Each error has a `code` and a `message`. Codes are the fixed uppercase identifiers given with each rule, such as `"INVALID_DATE"` or `"PERIOD_LOCKED"`. Clients translate codes into localized text for the Welsh and Irish versions of the portal, and the bulk import groups rows by code, so codes must be spelled exactly and must not be combined with other text. The `message` is a short English sentence that is shown when no translation exists; its wording is up to the implementation and is not tested.

Each code appears at most once in the result, even if the reason behind it could be found more than once. The order of errors in the array is not significant. The web portal and the mobile app sort errors by their own display priority, and the bulk import sorts them alphabetically by code. Tests compare the set of returned codes.

Apart from the two rules that stop validation early (invalid dates and an end before the start), all rules are independent. Every rule whose condition is met adds its error, and the function reports all of them together rather than stopping at the first one. Employees asked for this explicitly in the pilot, where fixing one problem only to be told about the next was the most common complaint.

Errors must be plain objects with exactly the two fields. Do not use `Error` instances, classes, or extra properties such as stack traces; the result is serialized to JSON and sent to the client unchanged. Do not reuse error objects between calls or share a single constant object that callers might modify.
