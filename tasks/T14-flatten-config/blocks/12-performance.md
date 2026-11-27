## Performance expectations

Configuration documents are small by most standards. The largest one in the organisation today belongs to the routing service, and it has a little under nine thousand scalars after flattening. The typical service has between fifty and five hundred. `flattenConfig` runs once per deployment in the pipeline, on demand when the diff view is opened, and once per invocation of the command-line tool. None of these call sites is performance-critical, but the diff view runs in the browser and is expected to open in well under a second.

The expected cost is linear in the size of the document. A single recursive walk that builds each flattened key as it descends, and writes each scalar into the result as it is found, meets that expectation easily. Building keys by string concatenation at each level is acceptable; there is no need for a more elaborate key builder.

The implementation must not walk the document more than once, for example by first collecting paths and then reading values in a second pass, and it must not build intermediate copies of sub-documents. Both approaches have been tried in the past and both made the diff view noticeably slower on the routing service's configuration.

Recursion depth is bounded by the nesting depth of the document, which the YAML loader limits to sixty-four levels, so a straightforward recursive implementation cannot overflow the stack. There is no need for an explicit stack or an iterative rewrite.

The function must not use `JSON.stringify` and `JSON.parse` as a way of copying or inspecting the document. Apart from being slow, that round trip silently converts non-finite numbers to `null` and drops undefined properties before the function has had a chance to apply its own rules, which would hide exactly the errors the function is meant to report.

Memory use is proportional to the size of the output, plus the recursion stack.
