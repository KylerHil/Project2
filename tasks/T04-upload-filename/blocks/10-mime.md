## MIME type

When the extension is allowed, the reported MIME type must match the expected MIME type for that extension, as listed in the allowed types. If it does not, the errors include `MIME_MISMATCH`.

Before comparing, the reported MIME type is reduced to its essence: everything from the first semicolon onward is removed, the rest is trimmed of surrounding whitespace, and it is converted to lowercase. So `text/plain; charset=utf-8` becomes `text/plain`, and `Application/PDF` becomes `application/pdf`. The result must then be exactly equal to the expected type. An empty MIME type, or one that becomes empty after these steps, never matches.

Both `jpg` and `jpeg` expect `image/jpeg`. There are no alternative MIME types: `image/jpg`, `application/x-pdf` and `text/comma-separated-values` are not accepted, even though some old clients send them. Those clients are rare enough that support asks the user to upload from a browser instead. The rule was tightened this way because a looser check let several renamed executables through as `application/octet-stream` before the security team noticed.

The rule is skipped when the extension is missing or not allowed, because there is nothing to compare against. In those cases the extension error alone tells the user what to fix.

The MIME type check is a consistency check, not a security guarantee. A malicious client can report any type it likes. The real protection comes from the content handlers, which open each stored file with a parser for its declared type and reject files that do not parse, and from the virus scanner. The check at upload time catches honest mistakes early: a photo renamed to `.pdf` by a tenant who thought that would make it a PDF, or a spreadsheet exported with the wrong extension. In both cases the user gets an immediate message instead of a broken preview a few minutes later.
