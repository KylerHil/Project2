## Change history

The conflict check has existed since the first release of Roomly and has been adjusted several times as the product grew from a single clinic to the whole network. The summary below lists the changes that affected the function's behaviour or interface; refactorings without behavioural change are omitted.

- v1.0: initial conflict check for a single site. Appointments were stored with times in seconds and status was a boolean `active` flag.
- v1.1: rooms from multiple sites stored together; room ids now include a site prefix. Times moved from seconds to minutes to match the front end.
- v1.2: cancelled appointments ignored instead of blocking the room. Previously staff had to delete cancelled appointments to free the room, which destroyed the audit trail.
- v1.3: editing support, so that an appointment does not conflict with its own previous version. Before this change the form deleted and re-created appointments on every edit.
- v1.4: the boolean status flag replaced by the three-value `status` field, and tentative holds introduced at the request of practice managers who wanted to reserve rooms for visiting specialists.
- v1.5: the function extracted from the endpoint into its own module so that the import job and the consistency report could share it. Its behaviour was frozen for the duration of the extraction and verified against a week of production traffic.
- v1.6: invalid candidate ranges explicitly refused after the legacy import produced several zero-length appointments that confused the day view.
- v2.0: the current version, documented in full in this specification. The interface was simplified to the five-field `Appointment` type, and the separate `isConflict` helper that callers used to import was removed.

Future work under discussion includes per-room opening hours and a variant of the function that returns the appointments standing in the way so that the form can show them. Neither is scheduled, and neither should influence the current implementation.
