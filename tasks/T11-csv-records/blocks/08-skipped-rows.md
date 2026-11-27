## Blank and comment rows

Import files often contain rows that are not customers at all. Two kinds of such rows are skipped silently, before any other validation is done.

A **blank row** is a row in which every cell is empty after trimming, or a row with no cells at all. Spreadsheet exports frequently end with several blank rows, and some users leave a blank row between groups of customers to make the file easier to read. Blank rows are skipped regardless of how many cells they have and regardless of whether those cells fall under known or unknown columns.

A **comment row** is a row whose first cell, after trimming, starts with the character `#`. Some users annotate their files with lines such as `# customers from the trade fair` or `#TODO check these`. The first cell is the cell at index 0 of the row, whatever column it belongs to; it does not have to be the `id` column. A `#` anywhere else, for example inside a note or at the start of a later cell, has no special meaning, and an id that starts with `#` can therefore only be imported if the `id` column is not the first column in the file.

Skipping a blank or comment row has no other effect. It does not count as a duplicate, does not influence later rows, and does not produce an error. The rows that follow are processed normally, and the order of the customers in the result is not affected.

These two rules exist mainly to make imports forgiving. Earlier versions of the import wizard rejected files with trailing blank rows, and users had to open the file in a text editor to remove them, which caused far more support requests than any other import problem. The current rule is that anything that is obviously not a customer is ignored without fuss, while a row that looks like a customer but has invalid data is skipped by the validation rules for required values.
