## Reserved device names

The archive export copies documents, under their original names, onto property managers' Windows file servers, where some names cannot exist. If the base name, meaning the part of the name before its final period, is `CON`, `PRN`, `AUX`, `NUL`, `COM1` to `COM9` or `LPT1` to `LPT9`, compared case-insensitively, the errors include `RESERVED_NAME`. For example, `con.pdf`, `Aux.docx` and `LPT3.txt` are rejected, while `console.pdf`, `com10.pdf` and `my-con.pdf` are accepted. A name without any period is its own base name.
