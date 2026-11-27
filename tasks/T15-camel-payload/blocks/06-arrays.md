## Arrays

Arrays are traversed element by element. The result for an array is a new array of the same length, in which each element is the result of applying the same rules to the corresponding element of the input. Order is preserved, and no elements are added, removed, merged or reordered.

This covers all the shapes that the booking system's responses use. An array of objects, such as the list of legs in a journey, becomes an array of objects with converted keys. An array of primitives, such as a list of seat numbers or tag strings, becomes a new array with the same primitives. Arrays nested inside arrays, which the booking system uses for timetable grids, are traversed in the same way at each level, so objects at any nesting depth inside arrays are handled exactly like objects anywhere else.

Arrays can also appear as top-level payloads. List endpoints, such as the one that returns a customer's upcoming bookings, return an array at the top level, and the function handles it just like an array found deeper in the payload.

Holes in arrays cannot occur, because the input always comes from `JSON.parse`, which never produces sparse arrays. The function does not need to handle them specially, and tests do not use them.

Array indices are not keys in the sense of this specification. They are never converted or renamed, and properties other than the elements of an array are not considered, because JSON arrays cannot have such properties.

The result array is always a new array, even when none of its elements had to change, for example when it contains only numbers. The gateway's response cache stores the converted payload and relies on it not being the same array as the parsed booking-system response, which is kept separately for auditing. A new array that contains the same primitive values satisfies that requirement; only the array itself needs to be new. Tests check this with an array of numbers, comparing the result with the input both structurally and by identity.
