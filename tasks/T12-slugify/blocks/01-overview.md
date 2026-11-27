## Project overview

Inkwell is a hosted publishing platform for newsletters and small online magazines. Writers compose articles in a browser-based editor, and Inkwell publishes them on the writer's own site, sends them to subscribers by email, and makes them available through RSS feeds. Several thousand publications use it, from personal blogs with a handful of readers to local news sites with tens of thousands of subscribers.

Every published article has a public address of the form `https://<publication>.inkwell.pub/p/<slug>`, where the slug is a short, readable, URL-safe string derived from the article's title. For example, an article titled "Ten Things I Learned Running a Bakery" is published at `/p/ten-things-i-learned-running-a-bakery`. Readers see the slug in their browser's address bar, in links shared on social media, and in the footer of every email, so it is a visible part of the product, not an internal detail.

The `slugify` function computes the slug for a title. It takes the title as a string and returns the slug. It is the only place in the codebase that turns titles into slugs: the editor calls it to show a preview of the address while the writer types, the publishing service calls it when an article is published, and the import tool calls it when a writer moves an archive of old articles from another platform.

The function does not decide whether a slug is already taken, does not store anything, and does not know which publication an article belongs to. Those concerns are handled by its callers, as described elsewhere in this specification. Its job is a pure text transformation, and the rest of this specification defines that transformation precisely, so that the editor preview, the published address and imported articles always agree.
