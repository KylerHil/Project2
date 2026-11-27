## Purity and side effects

`validateUpload` is a pure function. For the same input, it always returns an equal result. It does not read the clock, use random numbers, read environment variables or configuration files, read or write the file system, make network calls, or write logs. It keeps no state between calls: no caches, no counters, and no record of names it has seen.

The function must not modify its argument. The upload object is shared with the gateway, which attaches it to the stored document record, and several callers freeze it before calling. Any normalization, such as lowercasing the extension or reducing the MIME type to its essence, must happen on local variables. The returned objects and arrays are created fresh on every call, so callers may modify them; the email ingestion worker, for example, appends its own codes for attachments that exceed the per-email limit.

Constant data that does not depend on the input belongs at module level: the table of allowed types, the size limits and the set of forbidden characters. These never change while the process runs. Regular expressions at module level must not use the `g` or `y` flag, because those flags keep a `lastIndex` position between calls and would make results depend on earlier calls, a bug that has already happened once elsewhere in the Paperwell backend.

File names are personal data more often than one might expect. Tenants name files after themselves, their children or their medical conditions. For that reason, the function must never log the name and must never include it in an exception message. The gateway logs only the result codes and a document id.

Purity is what makes the function safe to call from every entry point. The tenant portal calls it in the browser before starting an upload to give instant feedback, using the same compiled module, and the gateway calls it again on the server. Both calls must give the same answer for the same metadata.
