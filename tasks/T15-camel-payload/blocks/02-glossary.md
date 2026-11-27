## Terms used in this module

**Payload.** A value obtained by parsing a JSON response body from the booking system. A payload can be an object, an array, a string, a number, a boolean or `null`. Most payloads are objects at the top level, but some list endpoints return an array, and a few status endpoints return a bare string or `true`.

**Plain object.** A JavaScript object whose prototype is either `Object.prototype` or `null`. Every object produced by `JSON.parse` is a plain object. Objects created by classes, such as `Date`, `Map` or custom classes, are not plain objects.

**Key.** The name of a property of a plain object. Only own, enumerable, string-keyed properties are considered; those are exactly the properties that `Object.keys` returns.

**snake_case.** The naming style used by the booking system, in which words are written in lower case and separated by single underscores, such as `seat_class` or `return_trip_date`.

**camelCase.** The naming style used by the TypeScript clients, in which the first word is written in lower case and each later word starts with an upper-case letter, with no separator, such as `seatClass` or `returnTripDate`.

**Conversion.** The renaming of a key from snake_case to camelCase according to the precise character rules given in this specification. The converted form of a key is a function of the key string alone: whenever a key is converted, the same input key yields the same result.

**Gateway.** The TypeScript service between the client apps and the booking system. It owns this module.

**Booking system.** The Python application that holds bookings, inventory and pricing. Its API is not under the gateway team's control and changes on its own schedule, which is one reason the conversion rules are written down in such detail: new fields appear in responses without notice, and they must come out of the gateway with predictable names.

**Client.** Any of the apps or widgets that talk to the gateway. Clients never talk to the booking system directly.
