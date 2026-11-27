## The default country argument

The second argument, `defaultCountry`, is an ISO 3166-1 alpha-2 code. Callers usually pass the shipping country of the order exactly as it is stored in the order record. Order records come from many shop systems, and some of them store country codes in lower case or with surrounding spaces, so the function trims the argument and compares it case-insensitively: `"de"`, `" DE "` and `"De"` all mean Germany.

If the trimmed, upper-cased value is not one of the five codes in the country table, the function returns `null` for every input. This applies to codes that are real but unsupported, such as `FR` or `NZ`, to three-letter codes such as `DEU`, to the empty string, and to anything else. Returning `null` for an unknown default country, even when the number itself is in international format and would otherwise be valid, is deliberate. It means a misconfigured caller fails visibly and consistently in our dashboards instead of working for some numbers and not for others.

The function does not throw for any value of `defaultCountry` that is a string. Non-string values cannot reach it, because every caller is TypeScript code compiled under strict mode and the parameter is typed as `string`.

It is worth repeating that the default country is a hint about how to read national-format numbers, not a constraint on the result. The result can belong to a different country than the default whenever the number states its own calling code. Code that needs to know whether the customer's phone is in the same country as the delivery address must compare the calling code of the result with the calling code of the shipping country itself; `normalizePhone` will not do that comparison.

Because the United States and Canada share a calling code and a trunk prefix, passing `US` or `CA` as the default country always gives identical results for the same input. Shops in both countries can therefore be configured without worrying about which of the two they pick.
