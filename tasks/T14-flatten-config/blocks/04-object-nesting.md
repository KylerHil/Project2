## Nested objects

When a scalar sits directly under a top-level key, its flattened key is simply that key. A document `{ region: "eu-west", replicas: 3 }` flattens to `{ region: "eu-west", replicas: 3 }`, unchanged.

When a scalar sits inside nested objects, its flattened key is formed by joining the object keys along its path with a single full stop, from the outermost to the innermost. For example, the document

```
{ database: { primary: { host: "db1.internal", port: 5432 } } }
```

flattens to

```
{ "database.primary.host": "db1.internal", "database.primary.port": 5432 }
```

There is no leading full stop before the first key and no trailing full stop after the last. Keys are not trimmed, re-cased or escaped in any way; a key written as `Max Connections` in the YAML file appears as `Max Connections` in the flattened key, spaces included.

Each nested object is visited recursively, to any depth. Engineers sometimes nest configuration six or seven levels deep for feature switches grouped by team and product area, and the function must handle that without special cases. There is no maximum depth in this module, because the YAML loader already enforces a limit of sixty-four levels for unrelated reasons, and that is far deeper than anything we see in practice.

Sibling keys in an object are independent. Flattening `{ cache: { ttl: 60, size: 1000 }, queue: { ttl: 30 } }` produces three entries: `cache.ttl`, `cache.size` and `queue.ttl`. Two different paths never produce the same flattened key as long as the input keys pass the validation rules, which is why the function does not need to detect collisions in its output.

The full stop is the only separator placed between two object keys. It is not configurable, because every tool that reads the settings store relies on it, and no option to change it will be accepted.
