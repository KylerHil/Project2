## Empty and long names

A file must have a name. If `name` is the empty string, the errors include `EMPTY_NAME`, and none of the other rules about the name, its extension or its MIME type are checked, because there is nothing to check. The size rules still run, so an empty name on an empty file produces both `EMPTY_NAME` and `EMPTY_FILE`.

A name must also be at most 120 characters long. If it is longer, the errors include `NAME_TOO_LONG`. Length is counted in Unicode code points, using `Array.from(name).length`, so that accented letters, letters from other scripts and emoji each count as one character. The limit is inclusive and covers the whole name, extension included: a name of exactly 120 characters is fine.

The function does not trim the name. A name made only of spaces is not empty; it is checked by the other rules like any other name. Leading and trailing spaces count toward the length. In practice, names with leading or trailing spaces come almost only from email attachments, and the ingestion worker has never reported a problem with them.

The length limit comes from the document list, where long names wrapped across several lines and pushed the action buttons off the screen on phones, and from the download headers, where some older browsers truncated names beyond a certain length and dropped the extension, so the downloaded file could no longer be opened. One hundred and twenty characters is long enough for the descriptive names that staff like to use, such as `2024-03 Maple Court unit 4B move-in inspection signed by tenant.pdf`.

Users who hit the limit are asked to shorten the name. The function does not shorten it for them, because only the user knows which part of the name matters. Long names are checked by the other rules as well, so a name can be reported as too long and as containing forbidden characters at the same time.
