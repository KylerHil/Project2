## History of this module

Harbor's first configuration mechanism was a set of environment variables per service, written by hand into deployment manifests. Nesting was expressed through naming conventions that each team invented for itself, and moving a service between teams often meant renaming dozens of variables. When the number of services passed two hundred, the platform team introduced YAML configuration files and the settings store, and the first version of the flattening code was written as part of that project.

That first version was a forty-line function in the deploy pipeline. It converted every value to a string, because the settings store at the time stored only strings, and it sorted the keys alphabetically before writing them. Both decisions were reversed later. When the store gained typed values, the string conversion became a source of bugs, with services reading `"false"` and treating it as truthy. The alphabetical sort was removed after feedback from engineers who reviewed diffs, as described with the ordering rules.

The second version introduced the rules about empty containers and about undefined properties, and it added the key validation after an incident in which a service used hostnames as keys in its configuration. The resulting flattened keys collided with keys from another section, and the service connected to the wrong database for about twenty minutes before the problem was noticed.

The current version, specified here, is the third. It moves the function out of the deploy pipeline into a shared module so that the diff view and the command-line tool use exactly the same code instead of their own reimplementations, which had drifted apart in small ways. It also adds the requirement that error messages contain the offending key or path, which the earlier versions did not provide.

The signature and the key format are considered stable from this version on.
