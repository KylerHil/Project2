## Change history

- **v1.0**: The first import wizard accepted only files with the columns in a fixed order: id, name, email, plan. Users had to rearrange their spreadsheets before importing, and many gave up.
- **v1.1**: Columns were matched by name instead of position, but the match was case-sensitive, so a header of `Email` was reported as a missing column.
- **v1.2**: Added the optional `phone`, `company` and `notes` columns, requested by users who wanted contact details on their invoices. The scheduled sync was added in the same release, with its own copy of the parsing code.
- **v1.3**: Header matching became case-insensitive and ignored surrounding whitespace. The sync job was updated two months later than the wizard, which caused files to import differently depending on the entry point.
- **v2.0**: Added the public import API, again with its own copy of the parsing code. Email addresses were lower-cased for the first time, but only by the API.
- **v2.1**: Trailing blank rows no longer caused the whole import to fail. Comment rows starting with `#` were introduced at the request of a large account that annotates its sync files.
- **v2.2**: Duplicate external ids within a file were detected. The first version kept the last row with each id, which surprised users, and was changed to keep the first accepted row a week later.
- **v3.0 (this version)**: Replaced the three copies of the parsing code with this single pure function, used by the wizard, the sync job and the API. The rules were written down in this specification for the first time, and the import help page was rewritten to match it.

Older versions remain in the repository history, together with the bug reports that led to each change, but their code should not be reused, because each of them differs from this specification in at least one rule.
