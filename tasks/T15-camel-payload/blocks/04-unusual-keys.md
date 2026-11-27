## Unusual keys

A few kinds of key do not follow the simple snake_case pattern. The booking system has some of each, and they have caused bugs before, so their handling is fixed explicitly here.

**Leading underscores.** Any underscores at the very start of a key are kept unchanged, however many there are. The booking system uses a leading underscore for internal bookkeeping fields such as `_version` and `_links`, and the clients look for those fields with the underscore. The rest of the key, after the leading underscores, is converted normally, so `_last_modified` becomes `_lastModified` and `__type_name` becomes `__typeName`.

**Trailing underscores.** An underscore at the very end of a key has nothing after it and is therefore kept. Python code uses a trailing underscore to avoid clashing with reserved words, so the booking system has fields such as `class_` and `type_`, which stay `class_` and `type_`.

**Repeated underscores.** When two or more underscores appear together in the interior of a key, each one is handled according to the character directly after it. Only the last underscore of the run can be followed by a letter or a digit, so only that one is removed, and the others stay. So `legacy__code` becomes `legacy_Code`. Such keys are rare and are usually mistakes on the booking-system side, but the rule keeps them unambiguous.

**Underscores before other characters.** An underscore followed by an upper-case letter, a hyphen, a full stop or any other character that is not a lower-case ASCII letter or a digit is kept, and the following character is unchanged. So `seat_A` stays `seat_A`.

**Empty key.** The empty string is a valid JSON key. It has no characters to convert and stays the empty string.

**Keys without underscores.** Keys that contain no underscore at all are returned unchanged, whatever their case. This includes keys that are already camelCase, keys in all capitals such as `ID`, and numeric keys such as `"2024"`.
