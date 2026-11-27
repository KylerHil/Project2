## Purity and side effects

`checkPassword` is a pure function. For the same candidate and the same context, it always returns an equal array. It does not read the clock, use random numbers, read environment variables or configuration files, make network calls, or write logs. It keeps no state between calls: no caches, no counters, and no record of passwords it has seen.

This is a security requirement as well as a design preference. The candidate is a plaintext password, and the identity service has a strict rule that plaintext passwords never leave the request that carries them. The function must not log the candidate, include it in an exception message, store it in a module-level variable, or pass it to any other module. The same applies to any value derived from it, such as a lowercased copy or a list of its characters. Derived values must be local to the call and become unreachable when the function returns.

Module-level constants are fine when they do not depend on the inputs. The common password list, the length limits, and compiled regular expressions without the `g` or `y` flag can all live at the top of the module. Avoid regular expressions with the `g` or `y` flag at module level; their `lastIndex` state survives between calls and has caused intermittent bugs elsewhere in the codebase.

The function must not modify its arguments. Strings cannot be modified in JavaScript, but the context object can, and callers rely on it staying unchanged. The returned array is always newly created, so callers can safely modify it.

Purity is what makes the policy easy to test and safe to call from several places. The API endpoint for live feedback calls the function on every keystroke, after a short debounce, and the requests may arrive out of order. Because the function has no state, the endpoint can process each request independently. The unit tests build inputs inline and need no setup or teardown.
