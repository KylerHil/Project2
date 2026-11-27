## Callers

Four entry points call `validateUpload`.

**Tenant portal.** When a tenant picks a file on their phone or computer, the portal calls the function in the browser with the file's name, size and MIME type before starting the upload. If the result is not `ok`, the portal shows the messages for each code under the file and does not start the upload. This saves tenants on slow mobile connections from uploading a large file only to have it rejected.

**Upload gateway.** Every upload, whatever its origin, passes through the gateway, which calls the function again on the server with the metadata it measured itself. This is the check that counts, because the browser check can be skipped by an old portal version or a modified client. If the result is `ok`, the gateway stores the file and passes the returned extension to the storage layer, which picks the content handler. If not, the gateway rejects the upload and records the codes.

**Email ingestion worker.** The worker receives emails sent to a property's ingestion address and calls the function for each attachment. Accepted attachments become uploads on the property. For rejected attachments, the worker replies to the sender with a short list of the rejected files and the messages for their codes, so the sender can fix and resend them. Inline images in email signatures are skipped by the worker before the function is called.

**Bulk import tool.** When a management company moves to Paperwell, its existing archive is imported with this tool. The tool calls the function for every file and writes a report of rejected files and their codes, which the company's staff use to fix and re-import the files.

None of the callers changes the name, size or MIME type before calling the function, and none of them adds rules of its own. When a new rule is needed, it is added here and every entry point uses it after the next release.
