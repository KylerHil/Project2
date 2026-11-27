## Change history

- **v1.0** (launch): minimum length of 8 characters, plus at least one uppercase letter, one lowercase letter, one digit and one symbol for every account. Errors were returned as a single message string.
- **v1.1**: added the check against the username after an incident in which several accounts at one accounting firm used their username followed by the year.
- **v1.2**: changed the return type to an array of codes so the front end could show a checklist and translate the messages.
- **v1.3**: added the built-in common password list, starting with the product name and the most common entries from public password lists.
- **v1.4**: removed the uppercase and lowercase requirement and the symbol requirement for members, and raised the member minimum from 8 to 10 characters, following the annual policy review. Admins kept the symbol requirement and received a separate minimum of 14 characters.
- **v1.5**: added the email local part check, and the rule that very short usernames and local parts are ignored, after users with two-letter usernames could not find any acceptable password containing common words.
- **v1.6**: added the `EDGE_WHITESPACE` rule after a series of lockouts caused by copied passwords with a trailing space.
- **v1.7**: switched length counting to code points after a bug report from a user whose emoji password was accepted at only six visible characters.
- **v1.8**: introduced the alphabetical ordering of codes to stabilise front end snapshots and audit log entries, and documented that every applicable code must be reported.
- **v1.9** (current): extended letter detection to all Unicode letters after customers in Norway and Poland reported that passwords made of local words were rejected for having no letter, and reviewed the rest of the policy with the security team.

Older versions are not kept behind flags. Passwords set under older policies remain valid until the user changes them, because the stored hash cannot be re-checked.
