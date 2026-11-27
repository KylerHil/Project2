## Why slugs matter

Slugs are part of every article's public address, and addresses on the web are expected to be permanent. Readers bookmark articles, other sites link to them, search engines index them, and subscribers forward old newsletters months after they were sent. If an address changes or breaks, all of those references stop working. Inkwell therefore treats slugs carefully: they must be readable, predictable, and stable once an article has been published.

Readability matters because readers see the slug before they click a link. A slug such as `how-we-cut-our-printing-costs` tells a reader what to expect, while an opaque id does not. Writers also care about how their addresses look, and several of the most popular feature requests over the years have been about slug formatting. The rules in this specification are the result of those discussions.

Predictability matters because the same title must always produce the same slug, on every device and in every part of the system. The editor preview runs the function in the writer's browser, the publishing service runs it on the server, and the import tool runs it in a batch job. If any of them produced a different result for the same title, the preview would show one address and the article would be published at another, which writers notice immediately and report as a bug.

Stability is handled by the publishing service rather than by this function: once an article is published, its slug is stored and never recomputed, even if the title is later edited. This function is therefore only responsible for producing the right slug for a title at the moment it is called; it does not need to know whether an article has been published before.

Slugs are only used in the path of an address. They never appear in subdomains, query strings or email subjects, so no additional escaping or encoding is applied after the function returns.
