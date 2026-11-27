## Glossary

The following terms are used throughout the Inkwell code base, its tickets and this document. Editors and developers use the same vocabulary, which helps when a copy-desk complaint has to be turned into a test case.

- **Headline**: the title of an article as stored in Inkwell. Some older tickets call it the "title" or the "hed"; all three mean the same thing. Subheadings and standfirsts are separate fields and are not passed to this function.
- **Raw headline**: the headline exactly as the writer typed it or as the importer produced it, before any formatting. This is the input to `toTitleCase`.
- **Display headline**: the result of `toTitleCase`, used wherever the headline is shown to readers.
- **Whitespace**: spaces, tabs, line breaks and other characters that JavaScript's `\s` pattern matches, including the non-breaking space that word processors insert.
- **Word**: a maximal run of non-whitespace characters in the headline. Punctuation attached to a word, such as a trailing comma or a leading quotation mark, belongs to that word.
- **Part**: a piece of a word between hyphens. A word without hyphens has a single part.
- **Capitalise**: to write a part with its first character in upper case and every other letter in lower case.
- **Acronym**: a part written entirely in capital letters, such as `NASA` or `BBQ`, that writers want kept exactly as typed.
- **Copy desk**: the small team of sub-editors who check headlines and body text before publication and who own the house style.
- **House style**: the style guide shared by all of the group's magazines. It covers spelling, punctuation, numbers and capitalisation, and this function implements the capitalisation part of it for headlines.
- **Lock**: an editorial flag that keeps a headline exactly as typed. Locked headlines never reach this function.

When writing code or comments for this module, prefer "word", "part" and "capitalise" as defined here. Avoid "token", which some contributors used for the same idea and which caused confusion with authentication tokens elsewhere in the code base.
