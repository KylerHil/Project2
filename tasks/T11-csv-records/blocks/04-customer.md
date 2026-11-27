## The Customer object

Each accepted row produces one `Customer` object with exactly these seven fields:

- `id`: the external id from the `id` column, as a non-empty string.
- `name`: the end customer's display name from the `name` column, as a non-empty string. It is often a company name, sometimes a person's name.
- `email`: the billing email address from the `email` column, normalised as described in the email rules.
- `plan`: one of `"free"`, `"pro"` or `"enterprise"`, taken from the `plan` column.
- `phone`: the billing contact's phone number from the `phone` column, or `null`.
- `company`: the legal company name used on invoices, from the `company` column, or `null`. It is separate from `name` because many users keep a short display name and a longer legal name.
- `notes`: free text from the `notes` column, or `null`. Users store things like "pays by bank transfer" or "contact only in the afternoon" there.

The object must be a new plain object with exactly these fields and no others. In particular, it must not contain fields for unknown columns, a row number, or the original cells, even though some of those would be convenient for debugging. The import service stores the objects as they are and compares them field by field with existing records to decide whether an import changes anything, so extra fields would make every import look like a change.

Values are stored as strings without interpretation, apart from the specific normalisation rules in this specification. Phone numbers keep their formatting, such as spaces, dashes, parentheses or a leading plus sign, because users format them in many national styles and Ledgerline only displays them. Notes keep their internal line breaks. Names keep their internal spacing and capitalisation exactly as given.

The result array lists the customers in the same order as their rows appear in `rows`. Skipped rows simply do not appear in the result, and no placeholder is left in their place.
