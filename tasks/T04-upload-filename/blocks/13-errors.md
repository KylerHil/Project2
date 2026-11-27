## Error handling

`validateUpload` never throws for inputs that match the declared types. Every string is a valid file name to check, including the empty string, names made only of spaces or periods, names thousands of characters long, and names containing unpaired surrogates, which some email clients produce when they cut a long name in the middle of an emoji. Every string is a valid MIME type, including the empty string and values with several semicolons. Every non-negative integer is a valid size. Each of these inputs produces a result, never an exception.

Rejections are ordinary results. An upload that breaks every rule is a normal input, and the function reports it through the `errors` array. The gateway returns a rejected result with a 422 status code, and the portal shows the messages for each code. Exceptions are reserved for real failures in the surrounding code, such as the storage service being unavailable when an accepted file is written.

The function does not validate argument types at runtime. TypeScript checks every caller, and the gateway parses the incoming metadata with its own schema before calling. If someone passes a negative or fractional size, which the gateway prevents, the behaviour is undefined, and the function does not need to handle it.

Do not catch exceptions inside the function to turn them into an error code, and do not add generic codes such as `UNKNOWN` or `INVALID_FILE`. If a valid input can make the function throw, that is a bug, and the fix starts with a test that reproduces it.

Write the checks so that they cannot take a long time on unusual input. File names come from users and from email headers that anyone can craft. Prefer simple character class tests and string methods such as `lastIndexOf` over complex regular expressions, and avoid nested quantifiers, which can take seconds to fail on a carefully chosen name of a few thousand characters.
