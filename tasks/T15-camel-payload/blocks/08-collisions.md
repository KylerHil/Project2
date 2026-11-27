## Key collisions

Two different keys in the same object can convert to the same result. The booking system's API has, at various times, returned both `booking_ref` and `bookingRef` in the same object during a migration, and it once returned `seat_1` and `seat1` side by side. Silently keeping one of them would hide a value from the clients, and which one survived would depend on property order.

When converting the keys of a plain object, the function therefore checks whether a converted key is equal to a key that has already been produced for the same object. If it is, the function throws an `Error`. The message must contain the converted key that collided, so that the gateway's error report shows which field is affected. For the object `{ "booking_ref": "A", "bookingRef": "B" }`, the message must contain `bookingRef`.

Collisions are only checked within a single object. The same converted key appearing in two different objects, for example in two elements of an array or in a parent and a child, is normal and is not a collision.

A key that converts to itself, such as `bookingRef` or `_version`, can still collide with another key that converts to the same string, and the check covers that case as well. In other words, the check compares the converted forms of all keys of the object, not only keys that actually changed.

When the function throws, the gateway responds to the client with a generic server error and reports the message, together with the endpoint and the booking-system request identifier, to the on-call engineer. The response body is never partially converted. This is acceptable because collisions only happen during booking-system migrations, which are announced in advance and tested against the gateway in the staging environment before they reach production.

No other situation in this module leads to an exception.
