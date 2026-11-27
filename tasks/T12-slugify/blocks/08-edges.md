## Leading and trailing hyphens

A slug never starts or ends with a hyphen. Titles often begin or end with punctuation, quotation marks, emoji or spaces, for example `"Why We Moved" — Part 2`, `...and then it rained`, or `Launch day! 🚀`, and the separator rule would turn each of those into a hyphen at the edge of the slug. Such hyphens are removed: the three titles above become `why-we-moved-part-2`, `and-then-it-rained` and `launch-day`.

Only hyphens at the very start and the very end are removed. Hyphens between words stay, since they are the only thing that separates the words. Because runs of separators were already collapsed into a single hyphen, there is at most one hyphen at each edge to remove, but an implementation that strips any number of edge hyphens with a regular expression such as `/^-+|-+$/g` is equally correct and slightly more robust.

Leading whitespace in a title is common because writers paste titles from other documents, and trailing whitespace is even more common because the editor does not trim the title field while the writer is typing. Neither must ever show up in the slug, and with the rules above they do not: whitespace is a separator, and a separator at the edge produces an edge hyphen, which is removed.

This rule is applied once, after separators have been turned into hyphens. It is not a separate trimming of the title, and the function must not trim the title as a first step instead, because that would not remove punctuation at the edges and would give different results for titles such as `(Draft) Spring issue`, which must become `draft-spring-issue`.

Writers sometimes ask whether a slug can intentionally start with a hyphen, for example to sort articles in a file listing. It cannot: no slug ever starts or ends with a hyphen, whatever the title.
