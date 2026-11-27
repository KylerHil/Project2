## Privacy and logging

Phone numbers are personal data under the data-protection rules that apply in every country we deliver to. The notification service is designed so that raw phone numbers are handled in as few places as possible, and `normalizePhone` is one of those places. That has a few consequences for how the function must be written.

The function must not log its input or its output, not even at debug level, and not even when it returns `null`. Logging a rejected number is especially tempting during development, but rejected numbers are often real numbers with a small typo, and they are just as sensitive as valid ones. If an engineer needs to investigate why certain numbers are rejected, they should use the anonymised sample set maintained by the data team, which replaces digits while keeping the shape of each number.

The function must not include the input in any error message or exception, which is in any case moot because the function never throws. Callers are responsible for their own logging, and the order-ingestion service logs only whether the result was `null`, never the number itself.

The result of the function is stored in the customer table with the same protection as the raw value. Shops can request deletion of a customer, at which point both the raw and the normalised numbers are erased. The deduplication job does not keep copies of numbers between runs.

The analytics export mentioned among the callers only counts results by calling code and never exports full numbers. That export is the reason the calling code must always be the first part of the result after the plus sign: the export reads the prefix and discards the rest immediately.

Finally, numbers are never sent to any third-party service for validation. The design described in this specification exists precisely so that all validation can happen locally, inside our own infrastructure, using nothing more than the country table and a few fixed rules.
