## Glossary

The following terms are used consistently throughout the Roomly code base, its tickets and this document. New contributors are encouraged to use the same words in code comments and commit messages so that searches find everything related to a concept.

- **Room**: a physical consultation room, identified by a string `roomId` such as `"slc-2-104"`. A room can host one appointment at a time. Shared spaces such as waiting areas are not rooms and are never booked.
- **Appointment**: a reservation of one room for a continuous time range. An appointment always refers to exactly one room; multi-room events are stored as several appointments that share a description but have different ids.
- **Candidate**: the appointment a user or the import job is trying to save. The candidate is passed to `canBook` separately from the stored data and may or may not already exist in storage.
- **Existing appointments**: everything already stored for the site being checked, across all rooms and all statuses, including cancelled records that are kept for auditing. The caller passes this list as loaded from the database, without filtering.
- **Site**: a clinic location. Site information is encoded in the room id prefix and is not needed by `canBook`. Callers only ever pass appointments from a single site, but the function must not rely on that.
- **Status**: the lifecycle state of an appointment, one of `confirmed`, `tentative` or `cancelled`.
- **Holding a room**: an appointment holds its room when it is taken into account when deciding whether a candidate may be booked.
- **Front desk**: the reception staff at each site who create most appointments by hand.
- **Practice manager**: the person at each site responsible for room allocation; practice managers can edit any appointment at their site.
- **Legacy system**: the older scheduling product, still used at three sites, whose data is copied into Roomly every night.

Terms such as "slot", "booking" and "reservation" appear in older tickets and in the legacy system's documentation. In this module they all mean the same thing as "appointment", and new code should use "appointment".
