## Postal codes

The postal code is required for every address. If the trimmed `postalCode` is empty, the error is `REQUIRED`. Otherwise, when the country is supported, the trimmed value must match the format for that country, or the error is `INVALID_FORMAT`:

- **US**: five digits, optionally followed by a hyphen and four more digits, as in `84601` or `84601-1234`.
- **CA**: letter, digit, letter, an optional single space, digit, letter, digit, as in `V6B 4Y8` or `V6B4Y8`. Letters may be upper or lower case.
- **DE**: exactly five digits, as in `20457`.
- **NL**: four digits, an optional single space, and two letters, as in `1012 AB` or `1012AB`. Letters may be upper or lower case.

Digits here mean the ASCII digits `0` to `9` and letters mean the ASCII letters. No other characters are allowed in any format, so a hyphen in a Canadian postal code, two spaces in a Dutch one, or a leading country prefix such as `D-20457` are all invalid.

The formats check shape, not existence. The function does not know whether `84601` is a real ZIP code or whether it belongs to the given city and region. The carriers do that check when the label is created, and the few mismatches they find are handled by customer service. Shape checks alone catch the large majority of typing errors, such as a missing digit or swapped fields.

When the country is missing or unsupported, the postal code is only checked for being present. Its format is not checked, because there is no country to take a format from. Lower-case letters are accepted in Canadian and Dutch postal codes because customers often type them that way on phones. The label printer converts them to upper case. The function does not report them as errors and does not change them.

Postal codes are never used to guess the country. A five-digit code fits both the United States and Germany, and the function always takes the country from the `country` field alone.
