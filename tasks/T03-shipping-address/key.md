## PO boxes and express shipping

Express parcels cannot be delivered to a post office box. When the method is `"express"` and `line1`, after trimming, starts with `PO Box`, `P.O. Box` or `Post Office Box`, compared case-insensitively, the result includes `{ field: "line1", code: "PO_BOX" }`. This error is reported only when `line1` has no other error. For example, `p.o. box 418` and `POST OFFICE BOX 9` are rejected for express. Standard and economy shipments to post office boxes are accepted.
