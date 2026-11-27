## Required and optional columns

The seven known columns fall into two groups. The required columns are `id`, `name`, `email` and `plan`. Without them a row cannot be turned into a meaningful customer: Ledgerline needs the external id to recognise the customer in later imports, a name to display, an address to send invoices to, and a plan to bill. The optional columns are `phone`, `company` and `notes`. They add useful information, but invoices can be issued without them.

Every import file must contain all four required columns in its header. If one or more of them is missing, the whole file is rejected with an error, as described in the error handling rules, and no customers are returned. A file with a missing required column is almost always the wrong file, or a file whose columns were renamed by the exporting tool, and importing only part of it would be more confusing than refusing it.

Optional columns may be missing from the header. When an optional column is not present in the header at all, the corresponding field is `null` for every customer produced from the file. For example, a file with the header `id,name,email,plan` produces customers whose `phone`, `company` and `notes` are all `null`. This is the most common case for first imports, since many users only keep the basic fields in their spreadsheets.

The presence of a column is decided once, from the header, for the whole file. It does not vary from row to row. A file either has a `phone` column or it does not, and every row is interpreted against the same set of column positions.

The required and optional groups are fixed in this module and are the same for every Ledgerline account. Some users have asked for custom fields, such as a VAT number or a purchase order reference. Custom fields are on the roadmap, but they will be handled by a separate function with its own contract, and must not be added here.
