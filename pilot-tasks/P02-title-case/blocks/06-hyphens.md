## Hyphenated words

Compound words joined by hyphens are common in headlines: `"farm-fresh"`, `"long-awaited"`, `"well-known"`, `"self-catering"`. House style requires each part of a hyphenated word to be capitalised separately, so `"farm-fresh"` becomes `"Farm-Fresh"` and `"long-Awaited"` becomes `"Long-Awaited"`. The hyphens themselves are kept exactly where they were; they are never removed, added or replaced with another dash.

A word is split into parts at every hyphen-minus character (`-`, U+002D). Words with more than one hyphen have more than two parts, and each one is handled on its own: `"four-star-rated"` has three parts, giving `"Four-Star-Rated"`. The acronym rule is also checked part by part, so `"covid-19"` becomes `"Covid-19"` while `"COVID-19"` keeps its acronym part unchanged.

Other dash characters do not split parts. The en dash (`–`) and the em dash (`—`) are used by writers for ranges and interruptions, and they are treated as ordinary punctuation that belongs to the characters around them. The copy desk asks writers to put spaces around em dashes; when they do, the dash ends up as a word of its own, which contains no letters and is therefore unchanged.

Parts can be empty when a word starts or ends with a hyphen, or contains two hyphens in a row, as in `"-ish"` or `"pre--war"`. An empty part has nothing to capitalise and contributes nothing to the output except the hyphens around it, which are kept. Such words are rare and usually typos, but the function must not throw or drop characters because of them.

Splitting at hyphens happens after whitespace normalisation. A hyphenated word still counts as one word, separated from its neighbours by single spaces, and only its capitalisation is handled part by part. Hyphens inside numbers, such as phone numbers or date ranges written with a hyphen-minus, are handled by the same rule; since digits have no case, the result is unchanged.
