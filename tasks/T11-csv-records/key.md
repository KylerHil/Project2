## Blank optional values

For the optional columns `phone`, `company` and `notes`, a cell that is empty or contains only whitespace means that the value is unknown, and the corresponding field of the customer must be `null`, never an empty string. This also applies when a row is too short to have a cell for that column. A non-blank cell keeps its trimmed text, so the field is either `null` or a non-empty string.
