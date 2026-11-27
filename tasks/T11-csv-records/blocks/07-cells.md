## Cleaning cell values

Every cell value is trimmed before it is used, with the standard `trim` method, which removes spaces, tabs, line breaks and other Unicode whitespace from both ends. Trimming happens before any other rule in this specification is applied, so a cell containing `"  pro  "` is a valid plan, and an email cell containing `" ana@example.com\t"` is treated exactly like `"ana@example.com"`. Whitespace inside a value, such as the space in `"Acme Corp"` or a line break inside a note, is never changed.

Trimming applies to every known column, required and optional alike, so no field of a customer ever starts or ends with whitespace. Users frequently paste values with trailing spaces, and before this rule existed, customers ended up with ids such as `"C-104 "` that did not match the same customer in the next import.

Rows do not always have the same number of cells as the header. When a row has fewer cells than the header, the missing cells at the end are treated exactly as if they were present and empty. When a row has more cells than the header, the extra cells are ignored, because they cannot belong to any named column. Neither situation is an error by itself, and neither causes the row to be skipped; the row is then judged by the same rules as any other row.

Cell values are never converted to other types. An id such as `"00042"` stays a string with its leading zeros, a phone number such as `"+44 20 7946 0000"` keeps its spaces and plus sign, and a note that happens to look like a number stays text. Ledgerline has had bugs in the past where ids lost their leading zeros after passing through a spreadsheet, and the import must not add another place where that can happen.

Letter case is preserved for every column except `email` and `plan`, which have their own normalisation rules.
