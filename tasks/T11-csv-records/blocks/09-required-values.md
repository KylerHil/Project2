## Required values

A row that is not blank and not a comment must have a usable value in each required column. After trimming, the `id`, `name`, `email` and `plan` cells must each be non-empty. If any of them is empty, the row is skipped. A row that is too short to reach a required column is treated as having an empty cell there, and is skipped for the same reason.

In addition, the email and plan values must be valid according to their own rules, which are described separately. A row whose email or plan is invalid is skipped as well. Rows are never partially imported: a row either produces a complete customer or nothing, and the function never fills in a missing required value with a default.

Validation does not stop at the first problem in the file. Every row is judged on its own, and a skipped row has no effect on the rows that follow, except through the duplicate rules for external ids. A file in which half of the rows are invalid still produces customers for the other half.

The function does not report which rows were skipped or why. The import wizard shows a summary of the form "1,204 customers imported, 3 rows skipped", which it computes by comparing the number of non-blank, non-comment rows with the number of customers returned, and then lets the user download the skipped rows by re-running its own lightweight checks. That reporting is deliberately kept out of this function, so that its return type stays a simple array of customers and every caller can use it the same way.

Values in optional columns never cause a row to be skipped. A row with an unusual phone number, a very long note, or a company name full of punctuation is accepted, because those fields are only displayed and are never used to send anything automatically. Only the required fields have validation rules, since Ledgerline depends on them to identify customers and to deliver invoices.
