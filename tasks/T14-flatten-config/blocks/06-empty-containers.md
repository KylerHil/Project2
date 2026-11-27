## Empty containers

An empty object or an empty list contributes nothing to the output. It produces no key at all, not a key with a `null` value and not a key with an empty-string value. For example, `{ features: {}, region: "eu-west" }` flattens to `{ region: "eu-west" }`, and an entirely empty configuration document `{}` flattens to an empty object `{}`.

This was a deliberate decision, made after some discussion. The alternative, writing a placeholder value for empty containers, would have let a round trip from the store back to a document reproduce the empty container. But the settings store cannot represent an empty container faithfully in any case, and placeholders caused confusing entries in the diff view whenever someone commented out the last item under a heading in their YAML file. Services that need to distinguish "no features configured" from "the features key is missing" should use an explicit scalar, such as `features_configured: false`.

The same rule applies at any depth. An object that contains only empty objects, such as `{ a: { b: {}, c: {} } }`, contributes nothing either, because none of its descendants is a scalar. The function must not produce an entry for `a`, for `a.b` or for `a.c`.

Containers that are not empty always contribute at least one entry, because they contain at least one scalar somewhere below them or they consist only of empty containers, in which case the previous paragraph applies.

Callers rely on this rule in one particular place: the diff view treats a key that exists in the store but not in the flattened output of the new document as removed. If a team empties a section of their configuration, all keys from that section show up as removed, which is the behaviour that operators asked for when reviewing deployments.

Empty strings are scalars, not empty containers, and are always kept.
