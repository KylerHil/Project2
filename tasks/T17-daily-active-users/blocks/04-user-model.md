## User data model

A `User` has an `id`, an `email`, and a `status`. The `id` is the same opaque string that appears in the `userId` field of events. Ids are unique within the `users` list; the accounts service guarantees this, and the export that feeds the analytics service never contains two records with the same id.

The `email` is the address the person uses to log in. It is required at sign-up and verified with a one-time code, so every account has one. The accounts service stores email addresses as the person typed them, including any capital letters, and compares them case-insensitively at login. The analytics service receives the stored value unchanged. Inside this module the email address is treated as personal data: it is never logged, returned, or copied into any output.

The `status` is either `"active"` or `"deleted"`. A deleted account is one whose owner asked for it to be removed, or that was removed by support after a long period of inactivity. Deleted accounts can no longer log in, and their habit data is erased within thirty days. The account record itself is kept in a minimal form, with id, email and status, for billing reconciliation and for analytics, which is why deleted accounts still appear in the `users` list. The word "active" in `status` describes whether the account still exists and has nothing to do with being a daily active user on any particular date.

The `users` list passed to `dailyActiveUsers` is the full export of account records at the time of the run. It contains far more accounts than are active on any given day, and it may contain accounts that never produced a single event. Its order is not meaningful.

Other account attributes, such as display name, sign-up date, subscription plan, country, or device platform, exist in the accounts service but are deliberately not included in this export. They are not needed to compute DAU, and keeping the export small reduces the amount of personal data the analytics service holds.
