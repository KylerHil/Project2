## How the settings store uses the output

The deploy pipeline calls `flattenConfig` on the merged document, then writes every entry of the result into the settings store under the service's namespace. The write is transactional: either all keys of the new configuration become visible to the service at once, or none of them do. Keys that existed in the store for that service but are missing from the new flattened result are deleted in the same transaction.

Running services read their configuration from the store through Harbor's client library. The client library offers two ways of reading. The first reads a single setting by flattened key, which is what most services do for simple values such as timeouts and feature switches. The second reads all keys under a prefix and rebuilds a nested structure from them, which is how services load larger sections, such as the list of upstream endpoints, into memory at startup. The client library's rebuilding logic is the inverse of `flattenConfig`, and it lives in the client library, not in this module.

Because services read by key, the spelling of flattened keys is effectively a public interface between the configuration file and the code that reads it. A service whose code reads `database.primary.host` will stop working if that key is spelled differently in the store, and the failure only shows up at runtime, after the deployment has gone out. This is why the key format is fixed and why changes to it are treated with the same care as changes to a public API.

The store limits flattened keys to 512 bytes in UTF-8. That limit is enforced by the store client when writing, not by `flattenConfig`, which accepts keys of any length.

Values are stored with their JSON type, so the store's API returns `3` for a number and `"3"` for a string. Services rely on this to avoid parsing values themselves, and it is the reason the function must preserve scalar types exactly.
