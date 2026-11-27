## Permissions

Roomly has a simple permission model. Front-desk staff may create and edit appointments at their own site. Practice managers may additionally edit appointments created by other users and may book rooms that are marked as restricted, such as procedure rooms that require specific equipment training. Administrators may do everything, including booking rooms at any site. Read-only users, typically practitioners, can view the day plan but cannot book.

Permission checks, meaning who may book which rooms, happen in the endpoint before `canBook` is called. The endpoint reads the user's role from the session, checks it against the room's restriction flags and the site, and returns `403 Forbidden` when the user is not allowed to book the requested room. Only requests that pass this check reach `canBook`.

`canBook` does not know about users or roles and must not try to enforce access rules. It receives no user information and must not attempt to derive any from appointment ids or room ids. The function answers whether a room is available for the candidate, not whether the current user is allowed to have it. Keeping these concerns separate means that the import job, which runs without a user session, can call `canBook` directly without inventing a fake user.

There is also no override mechanism inside the function. Practice managers sometimes ask for a way to force a booking that `canBook` refuses, for example to double-book a room deliberately for a joint consultation. The agreed answer is that they should cancel or edit the existing appointment first, or create the joint consultation as a single appointment. An override flag was proposed and rejected because it would make the function's answer depend on who is asking.

Audit logging of who created or edited an appointment is handled by the persistence layer when the appointment is saved. It is not related to `canBook`, which never writes anything.
