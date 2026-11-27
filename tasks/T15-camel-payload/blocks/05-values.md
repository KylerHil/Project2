## Values are never changed

The function renames keys. It does not change values. Every string, number, boolean and `null` in the payload appears in the result unchanged, at the same place in the structure.

This needs stating because some general-purpose case-conversion helpers also convert string values that look like identifiers, and the gateway once used such a helper by mistake. Values such as `"in_transit"`, `"window_seat"` or `"FERRY_STANDARD"` are enumeration values defined by the booking system. The client apps compare them against constants that use exactly the booking-system spelling, so converting them would break every status badge in the apps. For example, the payload `{ "booking_status": "in_transit" }` becomes `{ "bookingStatus": "in_transit" }`.

Numbers are copied without any formatting, rounding or conversion. Prices in the booking system are integers in minor units, and identifiers can be large integers that are already strings in the JSON; both are copied as they are. Booleans and `null` are copied as they are. The function never turns `null` into `undefined`, never removes properties whose value is `null`, and never adds properties that were not in the input.

Strings that look like dates, such as `"2025-06-01T09:30:00Z"`, are not parsed into `Date` objects. Date handling happens in the clients, which know which fields are dates from their generated types.

A primitive payload at the top level, such as the string `"ok"`, the number `0` or `false`, is returned as it is. The status endpoints that return such payloads go through the same code path as every other endpoint, so the function must handle them without special cases in the caller.

The values in the result are the same values as in the input. For primitives there is no distinction between "the same" and "a copy", and for objects and arrays the structure rules decide what is new and what is shared.
