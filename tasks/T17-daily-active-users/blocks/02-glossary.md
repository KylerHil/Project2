## Glossary

- **Account** or **user**: a registered Tidepool account, identified by an opaque string `id` assigned by the accounts service, for example `"usr_8f2k1q"`. One person normally has one account, but nothing in the analytics service tries to merge accounts that might belong to the same person.
- **Activity event**: a small record sent by the mobile client when something happens in the app, such as the app being opened or a habit being logged. Each event names the account it belongs to, the kind of thing that happened, and the calendar date on which it happened.
- **Engaged event**: an event that shows the person deliberately used the app. Only engaged events can make a user active. The exact list of engaged event types is part of the counting rules.
- **Passive event**: an event the client records without the person doing anything in the app, such as receiving a push notification. Passive events are kept for other reports but never make a user active.
- **Active user (for a date)**: an account that has at least one counted engaged event on that date. Being active is a yes-or-no property per account per date; it does not matter how many events the account produced.
- **DAU**: daily active users, the number of distinct active users for one date.
- **Activity date**: the `date` field of an event, a calendar date string in the form `"YYYY-MM-DD"`. It is already expressed in UTC by the ingestion pipeline.
- **Ingestion pipeline**: the service that receives events from the mobile clients, validates their envelope, and writes them to the event store. It runs before the analytics service and is owned by a different team.
- **Backfill**: recomputing DAU for past dates, for example after a bug fix. Backfills call the same function as the daily job, with a larger range of events.
- **Growth dashboard**: the internal web page where product managers and the growth team look at DAU and related metrics.
- **Accounts service**: the service that owns account records, including login email addresses and account status. The analytics service receives a read-only copy of these records.
