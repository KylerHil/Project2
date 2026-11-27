## Result format

`validateUpload` returns an `UploadCheck`, which is one of two shapes. When the upload is acceptable, the result is `{ ok: true, extension }`, where `extension` is the file's extension converted to lowercase, without the period, such as `"pdf"` or `"jpg"`. When the upload is not acceptable, the result is `{ ok: false, errors }`, where `errors` is a non-empty array of error codes.

The `errors` array lists every problem found, not only the first one. The tenant portal shows all problems together so that a tenant can rename or re-export a file once instead of trying several times. Each code appears at most once, even if the same problem occurs several times in a name. Each rule runs independently of the others, except where a rule says it is skipped in a particular situation.

The codes in `errors` are sorted in alphabetical order, using ordinary string comparison. The order has no meaning beyond being stable. It keeps the stored rejection records, the support dashboard and the snapshot tests of the portal free of noise when the implementation is refactored. Sorting once at the end, after all checks have run, is the simplest way to achieve this.

The `extension` in a successful result is used by the storage layer to pick the content handler, so it must be exactly one of the allowed extensions in lowercase. Do not include the period, and do not map `jpeg` to `jpg` or make any other substitution; the extension is returned as the file name has it, only lowercased.

Do not add other properties to either shape, such as a human-readable message, a suggested name or the detected type. The portal and the office app own the wording of messages and translate them into English and Spanish. A successful result and a failed result are never mixed: a result is either `ok: true` with no errors or `ok: false` with at least one error. The function returns new objects and arrays on every call.
