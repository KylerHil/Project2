## List elements in flattened keys

An element of a list is addressed by its zero-based index in square brackets, appended directly to the key of the list with no full stop before the bracket. For example, the `host` of the first object in a list under `servers` has the flattened key `servers[0].host`, and the scalars in a list under `ports` have the keys `ports[0]`, `ports[1]` and so on. A list inside a list continues the pattern, as in `matrix[1][0]`.
