## Data model and types

The function receives a `ConfigObject` and returns a `Record<string, ConfigScalar>`. The types are declared in the signature and are reproduced here with some commentary.

`ConfigScalar` is the union `string | number | boolean | null`. These are the only value types the settings store can hold, and they are exactly the value types of the returned object.

`ConfigValue` is either a `ConfigScalar`, a list of `ConfigValue`, or a `ConfigObject`. This recursive type mirrors what the YAML parser can produce under the parser options that Harbor uses. In particular, it never contains `undefined`, functions, symbols, `bigint` values or class instances when it comes from the parser.

`ConfigObject` is an object type with string keys whose values are `ConfigValue`. The top level of every configuration document is a `ConfigObject`, never a list or a scalar, because the Harbor loader rejects documents whose top level is anything else before `flattenConfig` is ever called.

There is one exception to the statement that the parser output is clean. Some services build part of their configuration in TypeScript before handing it to Harbor's client library, and plain JavaScript object spreads in those builders occasionally leave a property whose value is `undefined`. The type system does not allow that, but it happens at runtime through untyped code paths. The rules for how `flattenConfig` deals with such properties are described with the other value checks.

The returned object is a fresh plain object created by the function. Its prototype is the ordinary `Object.prototype`, and it has one own enumerable property per scalar found in the document. It does not share any structure with the input, which is trivially true since all its values are scalars.

Object keys in the input are arbitrary strings as far as YAML is concerned. They may contain spaces, upper-case letters, hyphens and non-ASCII characters, and all of these are preserved exactly in the flattened keys. A small number of key spellings cannot be represented unambiguously and are rejected, as described with the key validation rules.
