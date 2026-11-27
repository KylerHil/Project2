## Purity

`stockLevels` is a pure function. Given the same movements it must always return a deeply equal result, and it must have no observable effect other than returning that result.

In particular, the function must not modify the input array: it must not sort it in place, push to it, splice it, or reassign its elements. It must not modify any movement object either, which includes not writing a normalised SKU back into the `sku` field, not adding helper fields such as a cached sign or a parsed date, and not deleting fields. Callers frequently pass arrays that come straight from a shared in-memory cache, and the web store endpoint freezes its cached arrays and movement objects with `Object.freeze` to catch accidental mutation. Any attempt to write to a frozen object throws in strict mode, so an implementation that mutates its input will fail at runtime in production.

The function must not keep state between calls. There must be no module-level cache, memoisation table or counter that survives from one call to the next. Results from one call must never leak into another, and two concurrent callers in the same process must not be able to influence each other. Each call builds a brand-new result object, including brand-new inner objects for each warehouse, so that a caller who modifies the returned object cannot affect any other caller or any later call.

The function has no side effects beyond allocating memory for its result. It does not log, write files, emit metrics, call the network, read environment variables, or read the clock. Logging and metrics around stock calculations are done by the callers, which know the context of each call and can attach the right tags.

Purity also makes the function easy to test. Tests build movements by hand, call the function, and compare the result with an expected object. No mocks, fixtures or setup are needed.
