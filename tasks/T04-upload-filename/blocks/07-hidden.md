## Hidden files

A file name must not begin with a period. If the first character of `name` is a period, the errors include `HIDDEN_FILE`. Names such as `.lease.pdf`, `.env` and `.DS_Store` all produce this code.

On macOS and Linux, names that begin with a period are hidden by default, and the operating system or its tools create many such files automatically. When users select a whole folder in the office app, or when an email client attaches a folder as separate files, these hidden helper files come along. They are useless to Paperwell and confusing in the document list, because they appear next to the real documents with names nobody recognizes. Rejecting them at upload is simpler than filtering them out later.

A period at the start does not count as the separator between the base name and the extension. A name such as `.pdf` has a period only at the start, so it has no extension at all and also produces `MISSING_EXTENSION`. A name such as `.lease.pdf` has its last period after `lease`, so its extension is `pdf` and the extension rules are satisfied; it is rejected only as a hidden file.

The rule checks only the very first character. Periods elsewhere in the name are normal: `lease.v2.final.pdf` and `J. Smith income proof.pdf` are fine as far as this rule is concerned. The name is not trimmed, so a name that starts with a space followed by a period does not begin with a period and is not a hidden file under this rule.

The office app's folder upload feature filters out hidden files on the client side before sending anything, as an optimization. The upload service still checks them, because the email ingestion worker and the bulk import tool do not filter, and because older versions of the office app are still in use at several management companies that have not updated their desktop installations.
