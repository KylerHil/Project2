## Duplicate external ids

Within one import file, each external id may produce at most one customer. When several rows have the same `id` value, the first accepted row with that id produces the customer, and every later row with the same id is skipped. Ids are compared after trimming, exactly and case-sensitively: `"C-104"` and `"c-104"` are different ids, because many users' systems distinguish them, while `"C-104"` and `" C-104 "` are the same id.

Only accepted rows claim an id. If the first row with a given id is skipped for some other reason, for example because its email is invalid or its plan is unknown, it does not count, and a later valid row with the same id is accepted normally. This rule came from user feedback: people often fix a broken row by adding a corrected copy at the end of the file instead of editing the original line, and they expect the corrected copy to be imported.

Later duplicates are skipped even if they differ from the first accepted row in other columns. The function does not merge rows, does not prefer the row with more information, and does not compare the values at all. Keeping the first accepted row is simple to explain in the help text and gives predictable results.

Duplicate detection only applies within the rows passed to a single call. Whether an imported customer matches a customer that already exists in Ledgerline is decided by the import service, which looks up the external ids in the database after this function returns and turns matching rows into updates. This function has no access to existing customers and must not try to detect duplicates across imports.

Names, email addresses and other fields may repeat freely across different ids. Several end customers can share a billing email address, for example when one accounting firm handles invoices for several companies, and that is not a reason to skip a row.
