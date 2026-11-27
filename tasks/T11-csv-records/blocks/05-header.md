## Matching columns

Columns are identified by name, never by position. Users export files from many different tools, and the order of the columns varies from one tool to the next, so the function must find each known column by looking it up in the header.

Header names are matched after trimming surrounding whitespace and ignoring letter case. A header cell containing `" Email "`, `"EMAIL"` or `"email"` all identify the `email` column. Only surrounding whitespace is removed; a header such as `"e mail"` or `"e-mail"` does not match `email` and is treated as an unknown column. The comparison uses the standard `toLowerCase` method, which is sufficient because all known column names are plain ASCII words.

If the same known column name appears more than once in the header, the first occurrence (the one with the lowest index) is used, and later occurrences are ignored as if they were unknown columns. This happens with files exported from one popular spreadsheet tool, which duplicates a column when the user copies it, and in those files the first copy is the one that was edited.

Header cells that do not match any known column are ignored, together with the cells at the same position in every row. Users often include extra columns such as `created`, `owner` or `segment`, and an import must succeed without them having to delete those columns first.

The position of each known column is found once, from the header, and then used for every row. The function must not try to guess columns from the content of the rows, for example by looking for cells that contain an `@` sign. A file whose email addresses are in a column called `contact` cannot be imported until the user renames that column; the import wizard explains this in its help text and offers a column-mapping screen that renames header cells before the function is called.
