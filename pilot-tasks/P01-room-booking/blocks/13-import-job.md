## Import job

Three of the eleven sites still plan some of their week in the legacy scheduling system, mostly for recurring clinics run by visiting specialists. The nightly import job copies those plans into Roomly so that front-desk staff at every site see a single, complete picture of room usage the next morning.

The job reads records from the legacy system's export file and converts each into an `Appointment`: it maps legacy room names to Roomly room ids through a lookup table maintained by administrators, converts local timestamps to UTC minutes, and translates legacy status codes to `confirmed`, `tentative` or `cancelled`. Records that fail conversion, for example because a room name is missing from the lookup table, are rejected by the adapter before `canBook` is involved.

For each converted record, the job calls `canBook` against everything stored so far, including records accepted earlier in the same run. Records that can be booked are saved and added to the job's working list. Records that cannot be booked are written to a review queue for a human to resolve. The review queue shows the refused record next to the stored appointments in the same room on the same day, and a practice manager decides whether to move one of them, cancel one of them, or contact the legacy system's owner.

Because the job replays the legacy system's full plan every night, many records are re-imports of appointments that were already saved on a previous night. The legacy system preserves ids across exports, so a re-imported record carries the same id as its stored copy and is treated as an edit. This is one of the reasons why the editing rule exists, and why it must work even when nothing about the appointment has changed.

The import job, the review queue, and the legacy format are outside the scope of this function. They are described here only so that implementers understand why `canBook` must be deterministic, must not mutate its inputs, and must not stop working when it receives historical data.
