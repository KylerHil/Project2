## Privacy and account enumeration

Username availability is public information on Fernpost: anyone can visit a profile address and see whether an account exists. The availability check therefore does not leak anything that is not already visible. Even so, the trust and safety team asked for a few precautions, and they shape how the function is used.

The availability endpoint is rate limited per IP address and per signup session. A client that sends more than sixty checks per minute receives a 429 response and has to wait. This stops scripts from walking the whole namespace to build lists of members for spam. Rate limiting is handled by the API gateway before the handler runs, and `checkUsername` knows nothing about it.

`RESERVED` and `TAKEN` are deliberately shown to members with the same message, "That name isn't available". The API still returns the precise code so that the suggestion service and the migration summary can tell them apart, but the front end does not reveal which one applied. This avoids teaching impersonators which staff-like names are reserved and which ones simply belong to another member.

The function itself must not log the candidate or any entry of the taken list, and it must not include them in an exception message. Logs are kept for a year, while a deleted member's data must be gone after the ninety-day grace period. The API handler logs only the result code and a hashed session id, which is enough to investigate problems without storing names.

Suspended and deactivated accounts remain in the taken list on purpose. Releasing a suspended member's name immediately would let someone else pick it up and inherit the trust that other members placed in it, which is exactly the impersonation pattern that the separator rule and the reserved words were designed to stop. Only full deletion, after the grace period, releases a name for reuse by a new member.
