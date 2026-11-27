## Performance

Import files contain at most fifty thousand rows, which is the limit enforced by the upload form, the sync job and the API. A typical file has a few hundred rows, and the largest files come from a handful of accounts that sync their full customer database every night. Each row has between four and about thirty cells, depending on how many unknown columns the user's exporting tool includes.

The function should process the rows in a single pass. Find the positions of the known columns once, from the header, before looking at any row, and then read only the cells at those positions from each row. Looking up column names again for every row, or scanning every cell of every row, is unnecessary work that grows with the number of unknown columns.

Detecting duplicate external ids requires remembering the ids already accepted. A `Set` of strings is the natural choice and is fast enough for any file within the limits. Do not search the result array for each new row, because that makes the function quadratic, and a fifty-thousand-row file would then take noticeably long to preview in the wizard.

Avoid building large intermediate structures. There is no need to create a trimmed copy of every row before processing it, or to build an object per row keyed by column name; reading and trimming the handful of needed cells directly is both faster and simpler. Regular expressions are fine for the email check, but should be defined once at module level rather than created for every row.

Do not add caching across calls. Every call receives a different file, and the overhead of parsing the CSV text, which happens before this function runs, is much larger than anything this function does. With the single-pass approach described here, even the largest files are processed in a few milliseconds, which is well within the time budget of the wizard's preview request.
