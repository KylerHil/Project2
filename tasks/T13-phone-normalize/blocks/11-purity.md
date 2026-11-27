## Purity and determinism

`normalizePhone` is a pure function. Its result depends only on its two arguments. It does not read the clock, the environment, the process locale, configuration files or any global mutable state, and it does not write logs, metrics or anything else. The country table is a module-level constant that is never modified after the module has been loaded; making it `readonly` in the type system is encouraged.

Purity matters here for practical reasons rather than for style. The function runs in three very different places: in the order-ingestion service, in the nightly deduplication job, and in the browser as part of the shop dashboard's address-book view, where it is bundled through the same TypeScript source. The browser build has no access to Node.js modules, so the function must not import any. It must also not depend on `Intl` APIs whose behaviour differs between browsers, such as locale-dependent upper-casing; plain `toUpperCase` on the ASCII country code is sufficient.

Determinism also means that two calls with the same arguments always give the same result, in any order and in any process. We cache normalised numbers in the customer table and treat a mismatch between the cached and the freshly computed value as a signal that the code changed. If the function had any hidden state, that signal would become meaningless.

Inputs are plain strings and therefore immutable, so there is no question of mutating them. The same goes for the country table: helper functions may read it but must not add, remove or reorder entries at runtime, even temporarily. If a future version needs a configurable table, it will be passed in as an explicit argument, and that will be a separate, reviewed change to the signature.

Finally, the function must not perform any I/O to validate a number, such as a lookup against a numbering database. All of the knowledge it needs is in the country table and the rules in this specification.
