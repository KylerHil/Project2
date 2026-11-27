## Order of keys in the output

JavaScript objects preserve the insertion order of their string keys, apart from keys that look like array indices, which are always enumerated first in numeric order. Harbor's tools display flattened keys in the order in which they appear in the returned object, so the order is part of the contract.

The function inserts entries in the order of a depth-first walk of the document. Within an object, keys are visited in the object's own enumeration order, which for parser output is the order in which they appear in the YAML file. When the walk reaches a container, everything below that container is emitted before the walk moves on to the next sibling. For the document

```
{ name: "billing", database: { host: "db1", port: 5432 }, debug: false }
```

the keys of the result, in order, are `name`, `database.host`, `database.port`, `debug`. The diff view and the command-line tool's listing command show them in exactly this order, which keeps related settings next to each other and matches the order an engineer sees in the YAML file.

Lists are walked in index order, from the first element to the last, and each element is walked completely before the next one.

The function must not sort the keys. An earlier version sorted them alphabetically, and engineers found it hard to relate the sorted output to their YAML files, especially in long documents where related settings ended up far apart.

The rule about integer-like keys means that a top-level key such as `"404"` in an error-page mapping will be enumerated before other keys in the result, regardless of where it was inserted. That is a property of JavaScript objects, not of this function, and tests do not check the order of such keys. Every flattened key that contains a separator is not integer-like and keeps its insertion position.
