## The configuration diff view

Before a deployment is approved, the Harbor web console shows a diff between the configuration currently in the settings store and the configuration that the deployment will write. The diff view calls `flattenConfig` in the browser on the new merged document, reads the current flattened entries from the store, and compares the two sets of keys and values.

The view has three sections. "Added" lists keys that are present in the new result but not in the store. "Removed" lists keys that are in the store but not in the new result. "Changed" lists keys present in both whose values differ, where values are compared with strict equality, so a change from the number `30` to the string `"30"` is shown as a change. Within each section, keys are listed in the order in which they appear in the new result, or in the store's own order for removed keys.

Reviewers use this view to catch mistakes before they reach production, and the most common mistake it catches is an accidental change of type, for example a timeout that was quoted in the YAML file and became a string. Another common catch is a key that was renamed in the file but not in the code that reads it, which shows up as one removed key and one added key.

The view highlights the parts of a flattened key that differ between an added key and a removed key with similar spelling, which helps reviewers notice renames. That feature splits keys into their components using the same rules by which `flattenConfig` builds them, so it is one more reason why the key format must be followed exactly.

Because the diff view runs in the browser, the module must not import Node.js built-ins or any package. It is bundled from the same TypeScript source as the pipeline code.

The diff view never displays values for keys that the service has marked as secret. That marking is applied after flattening and does not affect `flattenConfig`.
