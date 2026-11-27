## Terms used in this module

**Configuration document.** The parsed form of a service's YAML configuration file, after environment overrides have been merged in. At the top level it is always an object. Its values can be scalars, nested objects, or lists, nested to any depth.

**Scalar.** A value that is not a container: a string, a number, a boolean, or `null`. Scalars are the only values that appear in the flattened output.

**Container.** An object or a list. Containers never appear as values in the flattened output; only the scalars inside them do.

**Object.** A plain JavaScript object with string keys, as produced by the YAML parser for a YAML mapping. The parser never produces class instances, dates, maps or sets; timestamps in YAML are configured to be parsed as strings.

**List.** A JavaScript array, as produced by the YAML parser for a YAML sequence. Lists can contain scalars, objects, other lists, or any mixture of them.

**Path.** The sequence of steps that leads from the top of the configuration document to a particular scalar. Each step is either an object key or a position in a list.

**Flattened key.** The single string that represents a path in the settings store, in the diff view and in the command-line tool. Flattened keys are the keys of the object returned by `flattenConfig`.

**Settings store.** The replicated key-value store from which running services read their configuration. Each entry has a flattened key and a scalar value. The store preserves the JavaScript type of each scalar, so the number `30` and the string `"30"` are different values there.

**Override.** A value from an environment-specific file that replaces a value from the base configuration. Overrides are merged before flattening, by a separate function, and `flattenConfig` never sees them separately.

**Diff view.** The page in the Harbor web console that shows, for a pending deployment, which flattened keys are added, removed or changed compared with the configuration currently in the store.
