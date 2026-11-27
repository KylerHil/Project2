## Out of scope

Several related operations are deliberately not part of `flattenConfig`, and implementations must not add them.

**Unflattening.** The inverse operation, which rebuilds a nested document from flattened entries, lives in Harbor's client library and is maintained by a different team. This module does not export it and does not need to anticipate how it works beyond producing keys in the format specified here.

**Merging.** Environment overrides are merged into the base document by a separate function before flattening. `flattenConfig` receives the merged document and has no notion of base values, overrides or environments.

**Schema validation.** Checking that the document contains the settings a service expects, with the right types and ranges, is done by a schema validator that runs on the nested document. `flattenConfig` only rejects the specific key and value problems that make flattening itself impossible or unsafe.

**Secret handling.** Some values are references to secrets, written as strings such as `"secret://billing/db-password"`. They are ordinary strings as far as this function is concerned and are copied like any other string. Resolving them happens inside the running service.

**Key transformation.** The function does not convert keys to a particular case, does not replace spaces or hyphens, and does not add a namespace prefix. The namespace is applied by the store client when writing.

**Value transformation.** The function does not trim strings, does not round numbers, and does not convert between types. What goes in as a scalar comes out as the same scalar.

**Comments and anchors.** YAML comments, anchors and aliases are resolved or discarded by the parser. By the time the document reaches this function, an alias has become an ordinary repeated value, and the function treats each occurrence independently, producing an entry for each path at which it appears.
