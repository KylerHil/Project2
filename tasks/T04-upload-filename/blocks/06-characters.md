## Forbidden characters

Some characters are not allowed anywhere in a file name. If the name contains any of them, the errors include `INVALID_CHARACTERS`, once, however many forbidden characters there are. The forbidden characters are:

- the forward slash `/` and the backslash `\`,
- the colon `:`, the asterisk `*` and the question mark `?`,
- the double quote `"`, the less-than sign `<`, the greater-than sign `>` and the vertical bar `|`,
- every control character from U+0000 to U+001F, which includes tabs and line breaks.

Every other character is allowed, including spaces, parentheses, ampersands, apostrophes, hash signs, commas, accented letters, letters from any script and emoji. Staff often use names such as `Unit 4B (signed) & final.pdf`, and tenants often name photos with emoji. Those names are fine.

Slashes are forbidden because file names are used to build download paths and export paths, and a slash would create a directory or let a crafted name escape the intended folder. The other punctuation marks on the list break the download headers in at least one major browser or are interpreted by the shell scripts that some management companies use to process their exports. Control characters cause invisible problems: a tab or a line break in a name splits rows in the CSV indexes that the archive export writes next to the documents, and a null character truncates the name in several libraries.

The rule looks at the name exactly as given, including the extension. A forbidden character in the extension is reported here, and the extension rules then judge the extension as they find it. For example, `report.pd?` contains a question mark, so it is reported as `INVALID_CHARACTERS`, and its extension `pd?` is not an allowed type either. The function does not try to replace forbidden characters with safe ones, because the result could collide with another document's name in the same list.
