## Input format

The function receives two arguments. `header` is an array of strings: the cells of the first line of the import file. `rows` is an array of rows, each of which is an array of strings: the cells of each later line, in file order. Both arrays come straight from the CSV parser.

The CSV parser handles everything related to the file format. It detects the delimiter (comma, semicolon or tab), removes quotes around fields, turns doubled quotes inside a quoted field into single quotes, keeps line breaks that appear inside quoted fields, and decodes the file's character set into JavaScript strings. By the time the rows reach `parseCustomerRows`, there is nothing left to unquote or decode. A cell containing `"Smith, Jones & Co"` with the quotes removed is simply the string `Smith, Jones & Co`.

The parser does not, however, trim whitespace or make any assumptions about the meaning of the data. Spreadsheet programs and other exporters frequently leave spaces around values, pad cells to a fixed width, or write a tab after a delimiter, and all of that arrives unchanged. The parser also does not make rows the same length. Some exporters omit trailing empty fields, so a row can have fewer cells than the header. Others add a trailing delimiter, so a row can have more cells than the header.

The header itself is not guaranteed to be clean either. Column names may differ in letter case from the names this function expects, may have surrounding whitespace, and may include columns that Ledgerline does not use, such as `created`, `owner` or `Lifetime value`. Files exported from some tools also include the same column name twice.

The `rows` array may be empty, in which case the result is an empty array, provided the header is valid. The function never receives the header as part of `rows`; the import wizard and the sync job both split it off before calling. The number of rows in a single import is at most fifty thousand, enforced by the upload limit.
