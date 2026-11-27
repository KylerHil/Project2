## Order of checks

When a candidate breaks more than one rule, the function reports only the first problem in this fixed order:

1. `TOO_SHORT`
2. `TOO_LONG`
3. `INVALID_CHARACTERS`
4. `INVALID_START`
5. `INVALID_END`
6. `CONSECUTIVE_SEPARATORS`
7. `RESERVED`
8. `TAKEN`

If none of these apply, the result is `OK`. The order is part of the contract. The signup form's messages are written with it in mind, and the migration script's summary groups names by the first problem, so changing the order changes the numbers in reports that partner societies receive.

The order goes from the cheapest and most obvious problems to the most expensive one. Length and character checks only look at the candidate. Start, end and separator checks look at particular positions. The reserved check compares against a short fixed list. The taken check is last because it is the only one that looks at the potentially large `taken` list, and there is no point scanning that list for a name that could never be registered anyway.

The order also produces the most helpful message for a member who is still typing. While the member has typed one or two letters, they see a gentle "keep going" message instead of a more alarming one. Once the name is long enough, the shape problems appear one at a time. Only when the name is a well-formed username does the form tell the member that somebody else already has it, which is the message that most often makes members try a different name.

Implementations do not have to be written as eight sequential `if` statements, but the observable result must always match this order. A good way to check this is to write a few tests with names that break two or three rules at once, such as `_x` (too short and a bad start) or `9 lives` (bad characters and a bad start), and confirm that the earlier code wins.
