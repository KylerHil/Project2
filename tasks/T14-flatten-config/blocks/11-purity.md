## Purity

`flattenConfig` is a pure function. It must not modify the document it is given in any way: no properties may be added, removed or changed on any object or list in the input, at any depth, and no containers may be frozen, sealed or reordered. The input is shared by the deploy pipeline with other steps that run after flattening, such as the validator that checks the document against the service's schema, and those steps must see the document exactly as it was loaded.

The function must not keep any state between calls. It does not cache results, it does not memoise sub-documents, and it does not register anything globally. Two calls with structurally identical documents return structurally identical results, whatever happened before.

The function must not perform any I/O. It does not read files, environment variables or the clock, and it does not log. Logging in particular is forbidden here because configuration values can be sensitive; the deploy pipeline has its own redacting logger and decides itself what to log about the flattened result.

The returned object is new, created during the call. Callers are free to modify it, for example by deleting keys that are managed elsewhere before writing the rest to the store, and such modifications must not affect the input document or any later call.

Tests check the no-mutation requirement by deeply freezing the input document before calling the function. Any attempt to write to a frozen object throws in strict-mode code, which the module is, so an implementation that modifies its input will fail those tests immediately. Implementations should not rely on the input being frozen or unfrozen; they should simply never write to it.

The function does not depend on the prototype of the input objects beyond what is needed to enumerate their own keys. It should use `Object.keys` or an equivalent, not `for...in`, so that inherited properties are never visited.
