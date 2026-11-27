## Error handling

`stockLevels` never throws for input that matches the declared types. Every movement in the input either contributes to the result or is skipped according to the rules in this specification; there is no case in which a well-typed movement causes an exception, an early return, or a partial result.

Callers are responsible for type validation. Movements loaded from the database are validated by the data access layer, which checks that every field exists and has the right primitive type before the array is handed to the function. Movements built in tests are checked by the TypeScript compiler. The function may therefore assume that `kind` is one of the four declared values, that `status` is `"posted"` or `"voided"`, that strings are strings and that `quantity` is a number. It does not need defensive checks against `null`, `undefined` or missing fields, and adding such checks is discouraged because they make the code harder to read without protecting against anything that can happen.

Within those types, the input may still contain values that are well-typed but meaningless, such as a quantity of `0`, a fractional quantity, an empty SKU after trimming, or a date string that is not a real date. The function handles each of these as described in the rules for that field: quantities that are not positive integers are skipped, dates are ignored entirely, and SKUs are used as their normalised form even if that form is unusual. None of these cases is reported as an error.

An empty input array is valid and produces an empty object. An input that contains only movements that do not count, for example only voided movements, also produces an empty object.

The function does not return error codes, `Result` objects, or lists of skipped movements. The data quality report that lists malformed movements is a separate job that reads the log directly, so `stockLevels` only needs to return the stock levels themselves.
