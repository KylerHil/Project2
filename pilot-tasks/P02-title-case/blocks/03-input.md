## Input

The single parameter, `title`, is the raw headline as a JavaScript string. It comes from one of three sources. Most headlines are typed directly into the headline field of the article editor, which is a single-line text box that nevertheless accepts pasted line breaks and tabs. Some are pasted from a word processor, which brings along non-breaking spaces, doubled spaces and the occasional trailing line break. The rest come from the archive importer, which reads headlines from older systems and passes them on without cleaning them up.

The string may be empty. An empty headline occurs for articles that are still drafts, and callers still ask for a display headline so that the preview page does not break. The string may also consist only of whitespace, for example when a writer has cleared a headline by selecting it and pressing the space bar. Both cases are handled by the whitespace rules.

Headlines are usually short, between three and fifteen words, but the archive contains a few headlines of several hundred characters where a whole paragraph was pasted by mistake. The function must handle these without any special treatment and must not truncate them; truncation for display is the job of the caller, which knows how much room it has.

The input may contain any Unicode characters. In practice almost all headlines are English text in the basic Latin alphabet, with occasional accented letters in names and food terms, curly quotation marks, dashes, digits, currency symbols, ampersands and emoji. The function must leave every character that it does not deliberately change exactly as it was. In particular it must not replace curly quotes with straight quotes, remove emoji or transliterate accented letters.

The input is always a string. The headline field cannot be `null` in the database, and the API layer converts missing values to the empty string before calling `toTitleCase`, so the function does not need to handle other types.
