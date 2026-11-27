## Extensions

Every file must have an extension. The extension is the text after the last period in the name, and it is compared in lowercase. If the name has no period, has a period only as its first character, or ends with a period so that nothing follows the last period, the errors include `MISSING_EXTENSION`. For example, `lease`, `.pdf` and `lease.` all produce this code.

When a name has an extension, it must be one of the allowed extensions listed in the allowed types. If it is not, the errors include `EXTENSION_NOT_ALLOWED`. The comparison ignores letter case, so `Lease.PDF` and `photo.JpG` have the extensions `pdf` and `jpg`. Only the last extension counts: `lease.pdf.zip` has the extension `zip` and is rejected, while `rent.ledger.v2.xlsx` has the extension `xlsx` and is accepted.

When the extension is missing, the extension rule and the MIME type rule are skipped, because there is nothing to compare. When the extension is present but not allowed, the MIME type rule is skipped, because there is no expected MIME type to compare against. In both cases the size rules still run, using the general size limit.

The extension is taken from the name as given, without trimming. A name such as `lease.pdf ` with a trailing space has the extension `pdf ` including the space, which is not allowed. Such names are rare and the user can fix them easily.

Extensions matter because they decide which content handler opens the file, and because users' computers use them to choose the program that opens a downloaded document. A file whose extension does not match its content either fails in the content handler, which produces a confusing error long after the upload, or opens in the wrong program on the user's computer. Checking the extension at upload time gives the user an immediate and understandable answer.
