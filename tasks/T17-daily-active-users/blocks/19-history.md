## Change history

- **v1.0 (SQL era)**: DAU was a SQL query over the raw event table, counting distinct accounts per UTC date over all event types. It was fast to write but hard to review, and it was copied and modified by several dashboards over time.
- **v1.1 (SQL era)**: push notification events were excluded after the incident in which DAU appeared to jump by more than sixty percent for two weeks. The fix was applied in the main query but not in two of the copies, which is how the numbers started to disagree between dashboards.
- **v2.0**: rewrite as the pure TypeScript function `dailyActiveUsers` with unit tests. All dashboards and jobs switched to the same function, and the copied SQL queries were deleted. The definition of engaged event types was written down for the first time and reviewed by the growth team.
- **v2.1**: `app_backgrounded` was added to the event types emitted by the mobile clients and classified as passive, after the Android background wake-up behaviour was discovered during testing of the new client release.
- **v2.2**: events with malformed dates from the old Android client are skipped instead of making the job fail. Before this change, a single malformed event caused the whole daily run to crash, and the on-call engineer had to delete the event by hand.
- **v2.3**: deleted accounts are kept in the account export as minimal records and are counted for their historical activity, so that recomputing old dates no longer lowers past DAU. This change was reviewed with the privacy officer.
- **v2.4**: events from unknown account ids are skipped silently. Previously they were counted, which let load-testing traffic from the mobile team leak into the numbers whenever a load test ran in production.
- **v2.5**: the result omits dates with no counted activity instead of including them with zero, which reduced the size of backfill outputs and simplified the dashboard code.

Every entry in this list was announced in the analytics changelog together with the backfill comparison report that showed its effect on stored numbers. Future changes should follow the same pattern.
