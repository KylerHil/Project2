## Glossary

- **Home**: one care home. Each home has its own roster, but workers occasionally work shifts at more than one home.
- **Worker**: an employee who can be rostered, identified by an opaque string `id` such as `"w-1187"`. Agency staff are booked through a different process and are not workers in Rosterly.
- **Shift**: a continuous period of work at one home in one role, from a start time to an end time. A shift is either assigned to a worker or open.
- **Open shift**: a shift that has no worker yet. Filling open shifts is the main job of managers and of the gap filler.
- **Role**: a job a shift requires, such as `"care-assistant"`, `"senior-carer"`, `"nurse"`, `"kitchen"` or `"housekeeping"`. Role names are lowercase strings defined in the HR system.
- **Candidate shift**: the shift for which the function is asked whether the worker can be assigned. It may currently be open, or assigned to someone else when it is being reassigned.
- **Existing shifts**: the shifts already on the roster that the caller passes in. They may belong to any worker and any home.
- **Active shift**: one of the worker's own shifts that still stands, as defined in the rules for which existing shifts are considered.
- **Unavailability**: a period during which the worker has said they cannot work, for example for childcare, study or a second job. Annual leave is entered as unavailability too.
- **Weekly limit**: the maximum number of minutes the worker's contract allows them to be rostered in one roster week.
- **Roster week**: a week running from Monday 00:00 to the following Monday 00:00 in the homes' local time.
- **Reason**: a short uppercase code explaining why an assignment is not allowed, for example `"ROLE_MISMATCH"`.
