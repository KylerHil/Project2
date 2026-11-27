## Property order

The result object for a plain object lists its properties in the same order as the input object. For each key of the input, in the order returned by `Object.keys`, the corresponding property is added to the result, with its key and value handled as this specification describes. Nothing is sorted, grouped or moved.

Property order matters to the clients in two ways. First, the gateway's response cache computes a hash of the serialized body to decide whether a cached response has changed, and a change in property order would produce a different hash and invalidate caches needlessly. Second, the debugging view in the internal app shows payloads as formatted JSON, and the support team compares those views with the booking system's own admin screens, which list fields in the original order. Keeping the order makes that comparison straightforward.

JavaScript objects enumerate integer-like keys, such as `"2024"` or `"7"`, before all other string keys, in ascending numeric order, regardless of the order in which they were added. That is a property of the language, and the function cannot and need not work around it. Keys with underscores are never integer-like, before or after conversion, so the rule only affects keys that are returned unchanged anyway. Tests do not check the relative order of integer-like keys.

Array elements are kept in their original order, as described for arrays.

The order requirement applies to the converted object as it is built. An implementation that first builds the result in some other order and then sorts it into the input order is acceptable in principle, but there is no reason to do that; building the result by iterating over `Object.keys` of the input and assigning each converted key in turn meets the requirement directly.

The relative order of keys is also what determines which of two colliding keys is met second, and therefore the moment at which a collision is detected. Since a collision always throws, that moment does not affect any result.
