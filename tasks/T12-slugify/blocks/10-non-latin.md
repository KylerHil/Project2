## Text in other scripts

Inkwell's slugs are deliberately limited to ASCII, because many of the places where addresses are shared, such as older email clients, some messaging apps and printed newsletters, handle non-ASCII addresses poorly. The consequence is that titles written in scripts other than Latin, such as Greek, Cyrillic, Arabic, Hebrew, Chinese, Japanese or Korean, do not contribute any letters to the slug.

Characters of those scripts are treated as separators, exactly like punctuation. A title that mixes scripts keeps only its ASCII letters and digits: `Москва 2024 recap` becomes `2024-recap`, and `東京 Travel Notes` becomes `travel-notes`. A title written entirely in a non-Latin script produces the fallback slug.

The same applies to Latin letters that do not decompose into an ASCII base letter and combining marks. Examples are `ß`, `ø`, `æ`, `đ` and `ł`. They are separators too, so `Straße` becomes `stra-e`, and `Ørsted` becomes `rsted`. These results are admittedly not pretty, and writers in the affected languages are advised in the help center to edit their slugs by hand when it matters. A transliteration table would solve the problem for some languages and create new problems for others, as explained in the rules for letters and diacritics, and the team decided that predictable results are more important than pretty ones.

Publications that write mostly in a non-Latin script usually set custom slugs for every article, using the slug field in the editor's advanced settings. Custom slugs entered there are validated by a different function and never pass through `slugify`, so nothing in this function needs to accommodate them.

Emoji, mathematical symbols, currency signs and all other non-letter characters outside ASCII are separators as well, with the single exception of characters that compatibility normalisation turns into ASCII letters, digits or an ampersand.
