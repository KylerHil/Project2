## Daily job

The scheduled DAU job runs every day at 03:30 UTC. It loads the account export, loads the events whose activity date falls in the previous seven days, calls `dailyActiveUsers` once, and writes the returned counts to the `dau_daily` table, replacing any rows that already exist for those dates.

The job recomputes seven days rather than only yesterday because mobile clients upload late. A phone that was offline over a weekend may upload Saturday's events on Monday, and those events should still raise Saturday's count. In practice, more than ninety-nine percent of events arrive within three days, and the seven-day window catches nearly all of the rest. Each day's number therefore settles over the course of a week, and the dashboard marks the most recent three days as provisional.

Because the job overwrites rows for the recomputed dates, it relies on the function returning complete counts for every date in the window that had counted activity. A date missing from the result is written as zero by the job. This is why the function must never drop a date that has counted activity, and why it does not need to emit dates without any.

The job does not filter the events by date before calling the function beyond selecting the seven-day window from the event store. It passes every event in that window, including passive events and events from unknown accounts, and leaves all counting decisions to `dailyActiveUsers`. This is deliberate: when the old SQL query was in use, the job itself applied some filters and the dashboard applied others, and nobody could say with confidence which rules a given number had been produced with.

If the job fails, it is retried twice at fifteen-minute intervals and then pages the on-call engineer of the data platform team. Because the function is pure and the job overwrites rows, retries are always safe and never double-count anything. Rerunning the job manually for an older window is also safe and is the usual way to repair a day after an ingestion outage.
