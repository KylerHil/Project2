## Backfills

When a counting rule changes, or when an ingestion bug is fixed and missing events are restored, the data platform team runs a backfill to recompute DAU for past dates. The backfill script loads one month of events at a time, calls `dailyActiveUsers` for that month with the current account export, and overwrites the matching rows in `dau_daily`.

Backfills always use the current account export, not a historical one, because historical exports are not kept. Account ids never change, so every old event still matches its account. Accounts created since then have no events in the old month, so their presence in the export does not affect the old dates. Small differences between a backfill and the original numbers are expected only when events were restored or a counting rule was deliberately changed, and both cases are announced in the analytics changelog before the backfill runs.

Before a backfill overwrites production rows, the script writes the new numbers to a staging table and produces a comparison report showing, for every date, the old value, the new value, and the difference. An analyst reviews the report and approves the overwrite. Large unexplained differences block the backfill until someone understands them.

Because months are processed independently, an account that is active on the last day of one month and the first day of the next is counted correctly on both dates, since each date belongs entirely to one chunk. There is no cross-chunk state, and the function does not need to know which chunk it is processing or whether there are other chunks.

The backfill script is also used, with a single day of events, to answer questions such as "how many people were active on the day of the outage". Analysts can run it locally against a read replica. Because the function is pure, its output in a local run matches what the production job would write for the same input, which makes these investigations easy to trust and to share with other teams.
