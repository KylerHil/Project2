## Key validation

Two kinds of object key cannot be represented safely in a flattened key, and the function must reject them by throwing an `Error`.

The first is a key that contains a full stop. Because the full stop joins object keys, a key such as `"db.host"` inside an object `settings` would produce the flattened key `settings.db.host`, which is indistinguishable from a key `host` inside an object `db` inside `settings`. Rather than invent an escaping scheme that every tool would have to understand, Harbor forbids full stops in configuration keys altogether. In practice this only affects a handful of services that used domain names as keys, and they have been migrated to lists of objects with a `domain` field.

The second is the empty string as a key. YAML allows an empty mapping key, but it would produce flattened keys with doubled or leading separators, and it has never been used intentionally in any of our repositories.

The check applies to every object key at every depth, including top-level keys. It applies even when the value under the offending key is an empty container that would otherwise contribute nothing; a bad key is a mistake in the file regardless of what it holds, and engineers want to hear about it early.

The function throws as soon as it meets the first invalid key, and the error message must contain the offending key exactly as written, so that the engineer can search for it in the YAML file. The message may contain more context, such as the path leading to the key, but tests only check that the key itself appears in it. No partial output is returned when a key is rejected, since the function throws instead of returning.

Keys containing other punctuation, spaces, upper-case letters or non-ASCII characters are valid and are copied unchanged. The only characters with special meaning are those described in this specification.
