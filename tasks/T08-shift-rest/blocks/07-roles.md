## Roles

A worker may only be assigned to a shift whose role they hold. If the candidate's `role` is not one of the strings in the worker's `roles`, the result includes the reason `"ROLE_MISMATCH"`.

Roles are compared as exact strings. They are lowercase identifiers defined by the HR system and are never normalized, abbreviated or translated, so `"Nurse"` and `"nurse"` are different roles, though only the lowercase form ever appears in practice.

There is no hierarchy of roles in this check. A nurse cannot automatically cover a care assistant shift, and a senior carer cannot automatically cover a nurse shift. Where a worker is trained and contracted to cover another role, HR adds that role to their list explicitly; this is why most senior carers hold both `"senior-carer"` and `"care-assistant"`. Keeping the hierarchy out of the code means that changes to training records are reflected immediately without a code change.

A worker with an empty `roles` list cannot be assigned to anything, and every check for them includes `"ROLE_MISMATCH"`. This is how new starters appear before their induction is complete, and it is intentional that they show up on the roster board but cannot be assigned.

The role rule does not stop the other rules from being checked. A manager who drags a housekeeper onto a nurse shift that also clashes with the housekeeper's unavailability is told about both problems at once. This was requested by home managers, who found it frustrating to fix one problem only to be told about another.

Agency workers, who are not Rosterly workers, are booked by role through the agency portal, and the agency is responsible for supplying someone with the right qualifications. Those bookings never pass through this function.
