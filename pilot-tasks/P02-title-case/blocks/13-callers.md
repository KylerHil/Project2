## Callers

Several parts of Inkwell call `toTitleCase`, and each has slightly different expectations around it, although all of them rely on the same output.

The article editor calls it in the browser on every keystroke in the headline field, to show a live preview of the display headline beneath the field. Writers find this useful because they can see immediately how their headline will look on the site. The editor also uses the result to decide whether to show a small notice saying "Display headline differs from what you typed", which appears whenever the output is not identical to the input.

The publishing service calls it on the server when an article is saved and stores the result in a `display_headline` column, so that index pages do not have to format headlines on every request. When the rules change, the archive re-indexing job recomputes that column for every article. Because both paths use the same function, a freshly saved article and a re-indexed archived article with the same raw headline always get the same display headline.

The newsletter builder calls it when assembling each weekly email, both for the list of articles in the body and for the subject line, which is usually the display headline of the lead article. Email clients truncate long subject lines, and the builder handles that truncation itself after formatting.

The print export calls it to produce headlines for the design team's layout software. The designers sometimes override the result by hand for space reasons, but they start from the formatted version.

Finally, the public search page calls it on the server to format the headlines in search results, because some search results come from an external index that stores only raw headlines.

None of these callers pass anything other than the headline, and none of them expect any information back except the formatted string. If a caller needs different behaviour, it applies its own processing before or after calling the function rather than asking for a flag.
