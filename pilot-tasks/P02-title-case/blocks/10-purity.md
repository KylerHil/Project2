## Purity and determinism

`toTitleCase` is a pure function. Its result depends only on its argument, and it has no side effects: it does not log, write to the database, call any service, read configuration, read the current date or time, or use random numbers. Calling it twice with the same headline gives the same display headline, on any server, on any day. JavaScript strings are immutable, so the input cannot be modified, but implementations should also avoid hidden state such as module-level caches of previous results.

Purity was a deliberate choice. The display headline is computed in several places: on the server when an article is saved, in the browser when the editor shows a live preview, in the newsletter builder, and in the archive re-indexing job. If any of these got a different answer from the others, readers would see an article listed with one headline on the index page and another on the article page, which happened regularly with the previous system and generated complaints. By keeping the function pure and sharing exactly the same module between server and browser, the team guarantees that every place agrees.

Because the same module runs in the browser, it must not rely on Node.js-only features. It must not import anything, and it should use only standard ECMAScript string and regular-expression features that are available in all evergreen browsers. Unicode property escapes in regular expressions, such as `\p{L}` and `\p{Lu}` with the `u` flag, are supported in every browser the magazines target and may be used.

Determinism also means locale independence. The function must give the same result whatever language the server or the reader's browser is set to, which is why it uses `toUpperCase` and `toLowerCase` rather than their locale-sensitive counterparts. A reader in Istanbul and a reader in Leeds must see the same headline.

There is no configuration. All rules are fixed in code, and changing them requires a code change reviewed by the copy desk, not a settings switch.
