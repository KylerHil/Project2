## Rename flow and partner migrations

Two other flows call `checkUsername` besides the signup form.

The rename flow in account settings lets a member choose a new username once every thirty days. The handler loads the taken list, removes the member's own current username from it, and calls `checkUsername` with the new name. If the result is `OK`, the old name is kept as a redirect for ninety days so that old links keep working, and then it is released. During those ninety days the old name stays in the taken list, so nobody else can grab it, but the member who gave it up can take it back.

The partner migration script brings in the member list of an allotment society that joins Fernpost. Each society sends a spreadsheet with the names its members used on the society's own forum. The script calls `checkUsername` for each name against the current taken list plus the names already accepted earlier in the same run, so that two members of the same society cannot both receive the same name. Names that come back with any code other than `OK` are not imported as usernames; those members receive an email asking them to pick a name when they first log in.

The script writes a summary for the society showing how many names were accepted and how many were rejected under each code. Society secretaries read this summary closely and often ask support why a particular member's name was refused. Support staff answer by pointing to the code and the rule that produced it, so the codes need to be accurate and stable.

Neither flow needs any extra parameters on the function. Both prepare the taken list themselves and pass the candidate as typed or as found in the spreadsheet. The migration script does not clean up names before checking them; a name with a trailing space in the spreadsheet is reported as `INVALID_CHARACTERS`, and the society is asked to fix its export.
