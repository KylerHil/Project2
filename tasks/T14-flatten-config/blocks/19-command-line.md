## The command-line tool

Engineers use the `harbor config` command-line tool to inspect configuration without opening the web console. It has three subcommands, and all of them call `flattenConfig` on a local or remote document.

`harbor config list <service>` prints every flattened key and value for a service, one per line, in the order of the flattened result. Values are printed in their JSON form, so strings appear in double quotes and numbers, booleans and `null` appear without them. This output is what most engineers see first when they wonder which settings a service has, and it is often pasted into tickets and chat threads.

`harbor config get <service> <key>` prints the value of a single setting. The key argument must be a flattened key exactly as it appears in the list output. There is no fuzzy matching; an engineer who types a key in a different spelling gets a "not found" message. This strictness has been requested repeatedly by the operations team, who use the command in scripts.

`harbor config check <file>` flattens a local YAML file without deploying it and prints either the number of settings or the error message from `flattenConfig`. Engineers run this before opening a pull request, and the continuous integration pipeline runs it on every change to a configuration file. Because of this, the clarity of the error messages directly affects how quickly engineers can fix a broken file, which is why the messages must contain the offending key or path.

The tool runs on engineers' laptops under Node.js and also in the CI containers. It bundles the same shared module as the deploy pipeline and the diff view, so there is exactly one implementation of the flattening rules across all of Harbor.

Shell scripts that wrap the tool usually call `get` with keys copied verbatim from the list output, so the two subcommands must agree exactly on the spelling of every key.
