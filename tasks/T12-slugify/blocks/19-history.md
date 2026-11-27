## Change history

- **v1.0**: Slugs were computed by replacing spaces with hyphens and lower-casing the result. Punctuation was kept, which produced addresses containing question marks and quotes that broke in many email clients.
- **v1.1**: Every character other than ASCII letters and digits became a hyphen. Accented letters were therefore dropped, and French and German writers complained about slugs such as `caf-cr-me`.
- **v1.2**: Added folding of diacritics through Unicode normalisation. The first version used canonical decomposition and did not handle ligatures or full-width characters; compatibility decomposition replaced it a few months later.
- **v1.3**: Runs of separators were collapsed into a single hyphen, and hyphens at the edges were removed, after writers pointed out addresses such as `--hello---world-`.
- **v2.0**: Introduced the fallback slug `untitled`. Before that, emoji-only titles produced an empty slug and the article overwrote the publication's index page, which was the most serious slug-related incident so far.
- **v2.1**: Apostrophes were removed instead of becoming hyphens, and the typographic apostrophe was added after the editor started converting typed apostrophes automatically.
- **v2.2**: Ampersands became the word `and`. Before that, "Salt & Pepper" and "Salt Pepper" produced the same slug, which confused writers of recipe newsletters.
- **v3.0 (this version)**: Rewrote the function as a single shared module used by the editor, the publishing service and the import tool, with a complete specification and test suite. Previously the editor had its own copy, which lagged behind the server by one or two rules at any given time.

Slugs of articles published under earlier versions are stored and are never recomputed, so changes to the rules only affect newly published articles.
