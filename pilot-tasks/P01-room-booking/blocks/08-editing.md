## Editing an appointment

Appointments are edited frequently. Patients ask to come in later, practitioners swap rooms, and practice managers extend sessions that are running long. When a user edits an appointment, the form passes the edited version as the candidate together with the full list of existing appointments, which still contains the old version because nothing has been saved yet. The candidate and the old version share the same `id`.

An existing appointment with the same `id` as the candidate must be ignored, so that an appointment never conflicts with its own previous version. Without this rule, extending an appointment from `600-660` to `600-690` would be refused because the new version overlaps the old one, which is clearly not what anybody wants. The rule applies whatever the old version's room, times or status are: a user moving an appointment to a different room, shortening it, lengthening it or shifting it entirely are all handled the same way.

Only the record with the matching id is ignored. All other existing appointments are still checked against the edited candidate in the usual way, so an edit that moves an appointment onto a time that another appointment already holds in the same room is refused, just as a new booking would be. Ids are compared with exact string equality; two different appointments never share an id, so there is no risk of ignoring an unrelated record.

When a brand-new appointment is being created, the candidate carries a provisional id that does not match anything in storage, and the rule has no effect. The function does not need to know whether it is checking a new appointment or an edit; it simply applies the id rule to every existing appointment.

Status changes are edits too. Confirming a tentative appointment, for example, sends the same appointment with a new status as the candidate, and because its old version is ignored the confirmation succeeds whenever nothing else in the room stands in the way.
