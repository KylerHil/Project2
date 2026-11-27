## Purity and determinism

`validateLeaveRequest` is a pure function. It must not modify the request, the policy, the `allowedTypes` array, or anything reachable from them. Callers pass objects straight from their caches, and the same policy object is shared by every request on the same contract during a bulk import, so an accidental write would leak into unrelated validations.

The function has no side effects. It does not log, write files, call the network, read environment variables, or read the current date or time. Everything it needs is in its two arguments, including the submission date, which the server supplies precisely so that the function does not have to ask the clock. A test that runs on 31 December must give the same result as the same test on 1 June.

Calling the function twice with the same input must give equal results. The order of codes in the result may differ between implementations, but a given implementation should be consistent, which is easiest if the rules are simply checked in a fixed order.

The function must not keep any state between calls. Earlier versions of the import job memoized results per policy, and the cache was never invalidated after a policy change, which let a whole practice's requests through with the wrong notice period. Caching, if it is ever needed, belongs in the caller.

Do not freeze, clone or otherwise defensively copy the inputs. Reading them is enough, and copying a policy for every one of tens of thousands of requests during an import is wasteful. The tests pass frozen objects to make sure that nothing is written, so an implementation that writes to its inputs will fail in strict mode.

Helper functions are welcome, but they should be pure as well and private to the module. Only `validateLeaveRequest` and the declared types are exported.
