## Allowed types

Paperwell accepts nine extensions, each with the MIME type that is expected for it:

| Extension | Expected MIME type |
| --- | --- |
| `pdf` | `application/pdf` |
| `jpg` | `image/jpeg` |
| `jpeg` | `image/jpeg` |
| `png` | `image/png` |
| `heic` | `image/heic` |
| `docx` | `application/vnd.openxmlformats-officedocument.wordprocessingml.document` |
| `xlsx` | `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet` |
| `txt` | `text/plain` |
| `csv` | `text/csv` |

PDF is by far the most common type, used for leases, notices and invoices. JPEG, PNG and HEIC cover photos, including inspection photos taken on phones; HEIC is the default photo format on iPhones, and tenants upload it directly from the camera roll. Word and Excel documents are used by staff for letters and rent ledgers. Plain text and CSV files are used for bank statements and payment exports.

Older Office formats such as `doc` and `xls`, archives such as `zip`, executables, scripts, HTML files and every other extension are not allowed. Archives were removed because the content handlers cannot preview what is inside them, and because virus scanners have repeatedly missed malicious content nested inside them. Users who need to send several files upload them one by one, or combine scans into a single PDF.

The list is kept in the code as a constant table. It is not read from configuration or from a database, and it is the same for every management company. Requests to add a type go through the security team and the team that maintains the content handlers, since a new type needs a handler before it can be accepted.

A lookup in this table should not be confused by unusual extensions that happen to match property names of plain JavaScript objects, such as `constructor` or `__proto__`. Use a `Map`, a `Set` or `Object.hasOwn` for the lookup.
