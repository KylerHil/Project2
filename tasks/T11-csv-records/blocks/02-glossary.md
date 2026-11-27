## Glossary

- **Import file**: a CSV file uploaded by a Ledgerline user, or fetched from their cloud storage, that lists their end customers, one per line.
- **Header**: the first line of the import file, containing the column names. It is passed to the function separately from the other rows, already split into cells.
- **Row**: one line of the import file after the header, split into cells by the CSV parser. A row is an array of strings.
- **Cell**: one string value in a row. The CSV parser has already removed quoting and unescaped embedded quotes, so a cell is exactly the text that appeared in the field. Cells are always strings, never `undefined` or `null`, but they may contain surrounding spaces, tabs or other whitespace.
- **Column**: a position in the rows, identified by the name at the same position in the header.
- **Known column**: one of the seven column names this function understands: `id`, `name`, `email`, `plan`, `phone`, `company` and `notes`. Any other column is ignored.
- **Required column**: one of `id`, `name`, `email` and `plan`. An import file must contain all four.
- **Optional column**: one of `phone`, `company` and `notes`. An import file may contain any of them, all of them, or none.
- **Customer**: the result object produced for one accepted row. Its shape is fixed by the `Customer` type.
- **Accepted row**: a row that produces a customer. **Skipped row**: a row that does not, for one of the reasons listed in this specification. Skipping is silent: the function does not throw or log when it skips a row.
- **Plan**: the subscription tier of an end customer: `free`, `pro` or `enterprise`.
- **External id**: the value of the `id` column. It is the end customer's identifier in the user's own systems, and Ledgerline uses it to recognise the same customer across repeated imports.
