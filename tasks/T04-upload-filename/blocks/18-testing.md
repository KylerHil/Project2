## Testing

`validateUpload` is covered by unit tests using Node's built-in test runner and `node:assert/strict`. Each test builds an upload inline, usually by spreading a known-good upload such as a small PDF and overriding one field, calls the function, and compares the whole result with `assert.deepEqual`. Comparing the whole result checks the shape, the extension, the codes and their order at the same time.

Each rule has its own group of tests with at least one upload that passes and one that fails. Boundary values are tested explicitly: names of 120 and 121 characters, sizes of exactly 25 MiB and one byte more, text and CSV files at exactly 5 MiB and one byte more, and a size of zero. The extension tests cover names without a period, with a period only at the start, with a period at the end, with several periods, and with upper-case extensions. The MIME type tests cover parameters after a semicolon, upper-case types, an empty type, and both `jpg` and `jpeg`.

Separate tests cover combinations: an upload with several problems at once checks that every code is reported once and in alphabetical order, and an empty name checks that the other name rules are skipped while the size rules still run. One test passes a frozen upload with an upper-case extension to make sure the function neither throws nor modifies its input.

Tests use invented names that look like real Paperwell documents, such as `lease-2024.pdf` or `Photo ID.JPG`, and never use names taken from real customer uploads. When support reports a problem with a real upload, the developer reproduces it with an invented name of the same shape.

The suite runs in well under a second. Continuous integration runs it with the type check on every pull request, and also runs it against the browser bundle of the tenant portal to make sure both builds behave the same. A change to any rule must update the tests, this document and the portal's message translations in the same pull request.
