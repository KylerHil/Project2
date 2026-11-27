## Callers and API

Three HTTP endpoints call `validateLeaveRequest` directly:

- `POST /leave/validate` is called by the portal and the app while a draft is being edited. It returns the list of errors as JSON with status 200, even when the list is non-empty, because a failed validation is a normal outcome rather than a server error.
- `POST /leave` submits a request. It replaces `submittedOn` with the server's date, validates, and returns status 422 with the error list if validation fails, or 201 with the stored request if it passes.
- `PUT /leave/:id` edits a pending request and behaves like submission, including the replacement of `submittedOn`.

The bulk import does not go through HTTP. It reads a spreadsheet, builds a `LeaveRequest` for each row, looks up the policy for each row's employee, and calls the function directly in the same process. Rows with errors are written to a review sheet with the codes and messages next to them.

The endpoints are responsible for authentication, for checking that the employee may request leave for the given `employeeId` (managers may enter leave for their staff), and for resolving the policy. They also reject bodies that do not match the TypeScript types, so the function itself never receives a number where a string is expected. They do not reject malformed date strings, because the error for those must come back in the same shape as every other validation error.

Response bodies include the error `code` and `message` exactly as returned. Clients rely on the codes being stable. Renaming a code is a breaking change that needs a coordinated release of the portal, the app, and the import review sheet, so new rules get new codes rather than reusing existing ones.

The function is also exported to the reporting team's scripts, which use it to audit historical data. Those scripts call it with old policies and expect the same answers that the endpoints would give.
