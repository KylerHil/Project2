## Input model

The function receives one `UploadFile` object with three fields:

- `name`: the file name as a string. It is never `null`, but it can be empty, very long, or contain any Unicode characters, because it comes from user devices and email headers. It has not been trimmed or cleaned by any caller.
- `sizeBytes`: the size of the file content in bytes. It is always a non-negative integer and never larger than `Number.MAX_SAFE_INTEGER`. The upload gateway measures it from the request body, so it is reliable even when the client lies about the size in a header.
- `mimeType`: the MIME type reported by the client or by the email attachment header. It may be empty, may contain upper-case letters, and may carry parameters after a semicolon, such as `text/plain; charset=utf-8`.

The object is passed read-only. The function must not modify it or keep a reference to it after returning. Callers often freeze it, and the same object is later attached to the stored document record exactly as it was received, so that support staff can see what the client originally sent.

The file name is the most important field. It is shown to every user who can see the document, it is used as the download name, and it is the name under which the archive export writes the file. The function judges the name as given; it never suggests a corrected name and never strips or replaces characters. If a name is not acceptable, the user is asked to rename the file and upload it again.

The content of the file is not part of the input. Earlier versions of the upload service tried to sniff the first bytes of the content to detect the real type, but that work moved to the content handlers, which already open the file and can do it more reliably. `validateUpload` only works with the metadata above, which keeps it fast and makes it safe to call before the full content has been received.
