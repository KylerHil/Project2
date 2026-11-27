## Output

The function returns a new string containing the display headline. Apart from whitespace normalisation, the output has exactly the same characters as the input in exactly the same order; only the case of letters may differ. No characters are inserted, deleted or reordered, and punctuation, digits, symbols and emoji pass through untouched. This guarantee lets the search index match display headlines against raw headlines by comparing them case-insensitively after collapsing whitespace, and it lets the copy desk trust that the function never rewrites a headline in a way they did not expect.

The output contains no leading or trailing whitespace and no runs of more than one space. Words in the output are separated by exactly one ordinary space. If the input was empty or contained only whitespace, the output is the empty string.

The output does not end with any added punctuation. Headlines in house style do not take a full stop, but if a writer typed one, it is kept; removing it is a copy-desk decision, not an automatic one. Likewise, question marks, exclamation marks, colons and ellipses are kept exactly where the writer put them.

Applying the function to its own output gives the same output again. This property, called idempotence, matters because some callers run the function on headlines that may already have been formatted, for example when an article is duplicated from another magazine and its display headline is copied into the raw headline field. The rules in this specification are designed so that formatting an already formatted headline changes nothing, and tests check this for a sample of headlines.

The output may be the same string as the input when the headline is already correctly formatted. Callers must not rely on getting a different object or the same object; they compare the strings by value. The function returns a primitive string, never a `String` object, an array of words or a structure with metadata.
