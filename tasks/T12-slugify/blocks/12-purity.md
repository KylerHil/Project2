## Purity and determinism

`slugify` is a pure function. Its result depends only on the title, and calling it twice with the same title must return the same slug. It must not read the current time, use random numbers, read environment variables, write logs, or access files, the network or any storage. It must not depend on the locale of the machine it runs on.

The locale requirement deserves attention, because it is easy to break by accident. Methods such as `toLocaleLowerCase`, `localeCompare` or `Intl` formatters give different results depending on the runtime's locale settings; the best-known example is the Turkish dotted and dotless `i`, where locale-aware lower-casing of `I` produces `ı` rather than `i`. The editor preview runs in writers' browsers all over the world, with all kinds of locale settings, while the publishing service runs on servers configured for English. Using any locale-aware method would make the preview disagree with the published address for some writers. The function must use `toLowerCase` and `normalize`, which are locale-independent.

The function must not keep state between calls. A module-level cache of recent titles and their slugs might look like an easy optimisation for the editor preview, but it is not allowed: it would grow without bound in the long-running publishing service, and it would make behaviour depend on call history, which complicates debugging. Constant data, such as precompiled regular expressions and the fallback slug, may live at module level, as long as it is never modified.

Strings are immutable in JavaScript, so there is no risk of modifying the caller's title. The function should still avoid patterns that suggest mutation, such as building the result in a module-level array, and should simply return a new string.

Determinism is tested by running the full test suite in Node.js on the server and in two browsers in the editor's test pipeline, and requiring identical results everywhere.
