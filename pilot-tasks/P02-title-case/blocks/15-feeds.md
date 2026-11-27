## Feeds, search and metadata

The display headline appears in several machine-readable places as well as on the page. RSS and Atom feeds use it as the item title, the HTML `<title>` element and the Open Graph `og:title` tag use it for link previews on social media, and the structured data embedded in each article page uses it as the `headline` property. All of these are generated from the stored `display_headline` column and therefore from the output of this function.

Because these places are visible to search engines and aggregators, consistency matters more than it might seem. If the same article were listed with two different capitalisations, aggregators would sometimes show it twice, and search engines would occasionally pick the wrong version for the result snippet. Storing one display headline and using it everywhere avoids both problems.

Escaping for HTML, XML and JSON is performed by the templates that produce each format, after `toTitleCase` has run. The function must not escape ampersands, angle brackets or quotation marks itself. A headline such as `"Fish & Chips"` is returned with a plain ampersand, and the feed template turns it into `&amp;` where necessary. Escaping twice was a common bug in the old system, which produced headlines containing the literal text `&amp;amp;` in some feeds.

Search indexing uses the raw headline, not the display headline, for matching, because readers search with whatever capitalisation they like and the index is case-insensitive anyway. The display headline is stored alongside for showing results. This is why the guarantee that the function never changes anything except letter case and whitespace is important: the index assumes that the two forms match each other once case and whitespace are ignored.

Character limits for titles in feeds and metadata are applied by the templates. They truncate on a word boundary and add an ellipsis where needed, always after formatting.
