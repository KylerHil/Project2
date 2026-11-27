## Privacy

Tidepool's privacy policy promises that habit data is used only to provide the service and to produce aggregate statistics that do not identify anyone. DAU is one of those aggregate statistics, and the function is designed so that its output never contains personal data.

The result contains only date strings and counts. It must not contain user ids, email addresses, or anything derived from them, such as hashes or truncated ids. The function must not log anything, so there is no risk of personal data leaking through log lines either, and error messages, if any were ever thrown, must not include input values.

Within the function, email addresses and ids are held only in local variables for the duration of the call and are not stored anywhere. The function must not copy the `users` list into a module-level cache to speed up repeated calls, both because of the purity rule and because the privacy review approved the module on the basis that it keeps no data between calls.

Very small counts can in principle identify individuals, for example a DAU of one on a filtered custom range. Suppressing small values is the responsibility of the dashboard, which hides any count below ten in custom views that are filtered by country. The function itself reports exact counts, including ones and twos, because the daily job and backfills need exact values for the stored table and because rounding or suppression in the function would make it impossible to compare stored values with raw data.

The privacy officer reviews any change to what this function reads from its inputs. Adding a new account attribute to the export, for instance, requires a short written justification and approval before the field may be used in counting. The current export, with only id, email and status, was approved as part of the rewrite and is shared with two other analytics functions that read the same records. Everything else stays in the accounts service.
