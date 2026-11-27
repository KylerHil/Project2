## Purity

`parseCustomerRows` is a pure function. Its result depends only on its two arguments, and calling it twice with equal arguments must produce equal results. It must not read the current time, use random numbers, read environment variables, write logs, or access files, the network or the database.

The function must not modify its arguments. The `header` array, the `rows` array and every row array belong to the caller. The import wizard, in particular, keeps the parsed rows in memory while the user reviews the import, and shows them in a preview table next to the resulting customers. Trimming cells in place, padding short rows with empty strings, sorting rows, or removing skipped rows from the input array would change what the preview shows and could make a second call return different results. If the implementation needs modified data, such as a lower-cased copy of the header, it must build new arrays.

Tests freeze the header, the rows array and each row with `Object.freeze` before calling the function, so any attempt to write to them fails loudly in strict mode. An implementation that only reads its arguments is unaffected.

The returned array and the customer objects inside it must be new objects created by the function. They must not share structure with the input, and they must not be reused between calls. The import service sometimes modifies the returned customers, for example to attach the Ledgerline account id before saving, and it must be able to do so without affecting anything else.

The function must not keep state between calls. Module-level caches, for example remembering the column positions of the last header seen, are not allowed, because the scheduled sync processes files from many different accounts in the same process, one after another, and each file has its own header. Constant data that never changes, such as the list of known column names, may live at module level.
