## Converting a key

A key is converted by scanning it from left to right and handling each underscore according to the character that follows it.

An underscore that is directly followed by a lower-case ASCII letter (`a` to `z`) is removed, and the letter that followed it is replaced by its upper-case form. So `departure_time` becomes `departureTime`, and `return_trip_date` becomes `returnTripDate`.

An underscore that is directly followed by an ASCII digit (`0` to `9`) is removed, and the digit is kept as it is. So `address_line_2` becomes `addressLine2`, and `fare_2024_q1` becomes `fare2024Q1`.

Every other character of the key is kept exactly as it is, in its original position. In particular, letters that were already upper case stay upper case, and letters that do not follow an underscore are not changed, even if they are upper case. So `HTTP_status` becomes `HTTPStatus`, and `bookingRef`, which contains no underscore, stays `bookingRef`.

These rules apply to underscores in the interior of a key. Underscores at the start or the end of a key, and underscores followed by something other than a lower-case letter or a digit, are covered by the rules for unusual keys, which take precedence where they apply.

Only ASCII letters are upper-cased. The booking system does not use non-ASCII characters in field names, but if one appears after an underscore, the underscore is kept and the character is left unchanged, as for any other character that is not a lower-case ASCII letter or a digit. This avoids locale-dependent case mapping, which differs between JavaScript engines for a few characters and would make the result depend on where the gateway runs.

The converted form of a key depends only on the characters of the key itself, never on the value stored under it or on its type. There is no dictionary of special words; `api_url` becomes `apiUrl`, not `apiURL`.
