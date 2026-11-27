## Recurring appointments

Many appointments repeat. A physiotherapist might see patients in the same room every Tuesday morning for a year, and a diabetes education group might meet on the first Monday of every month. Roomly supports these through recurring series, which are created through a separate dialog in the web form and stored as a series definition plus individual occurrences.

Recurring series are expanded into individual appointments before they reach `canBook`. The series service generates one `Appointment` per occurrence, each with its own id, room, start, end and status, and each occurrence is checked separately, so `canBook` only ever deals with single appointments. The series service decides what to do when some occurrences are refused: by default it saves the occurrences that can be booked and lists the refused dates for the user, who can then choose a different room for those dates.

Because occurrences of the same series are ordinary appointments once they are stored, they are treated like any other existing appointment when later candidates are checked. There is no concept of a series-level reservation that blocks a room in some abstract way, and `canBook` must not try to infer series membership from ids, times or anything else.

When a series is edited, for example moved from Tuesdays to Wednesdays, the series service sends each changed occurrence as a candidate with the id of the occurrence it replaces. The editing rule therefore applies occurrence by occurrence, and no special handling for series is needed.

Occurrences of a series are checked one at a time against the stored appointments only; the series service does not add earlier occurrences of the same series to the list before checking later ones, because occurrences of a weekly or monthly series are never on the same day. Exceptions to a series, such as a cancelled occurrence over a public holiday, are stored as cancelled appointments and are therefore ignored when later candidates are checked.
