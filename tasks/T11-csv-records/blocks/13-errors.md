## Error handling

`parseCustomerRows` throws in exactly one situation: when the header does not contain all four required columns. In that case it throws an `Error` whose message contains the name of at least one missing required column, written in lower case as in this specification, for example `"missing required column: email"`. If several required columns are missing, the message may name only the first one or list all of them; tests only check that an `Error` is thrown and that its message mentions a missing column's name. The function must throw before looking at any row, so an empty `rows` array with an invalid header also throws.

The import wizard catches this error and shows the user a message asking them to check the column names, together with the list of required columns. The scheduled sync catches it, stops the sync for that file, and emails the account owner. The public API turns it into an HTTP 422 response. None of these callers depends on the exact wording of the message, but support staff read it in logs, so it should be clear.

In every other situation the function must not throw. Invalid rows are skipped rather than reported, unknown columns are ignored, short and long rows are handled as described, and an empty `rows` array with a valid header returns an empty array. Strings with unusual characters, very long cells, and rows consisting entirely of whitespace are all valid input.

The function also does not validate the types of its arguments at run time. The CSV parser always produces arrays of strings, and TypeScript enforces the declared types for every caller in the codebase. Defensive checks such as testing whether a cell is really a string are unnecessary and should be left out, since they make the code longer without protecting against anything that can actually happen.

The function never logs, and it never returns a partial result together with an error.
