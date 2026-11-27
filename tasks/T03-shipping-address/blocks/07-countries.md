## Supported countries

Northbank ships to four countries: the United States (`US`), Canada (`CA`), Germany (`DE`) and the Netherlands (`NL`). The trimmed `country` value must be exactly one of these four codes. Codes are compared exactly and are case-sensitive: `us` or `Us` is not a supported country code, because every caller is expected to send codes in capital letters as ISO 3166-1 defines them.

If `country` is empty after trimming, the error is `REQUIRED`. If it is not empty but is not one of the four codes, the error is `UNSUPPORTED_COUNTRY`. Country names such as `Germany` or `Deutschland`, three-letter codes such as `USA`, and codes of other countries all produce `UNSUPPORTED_COUNTRY`.

The country controls several other rules: the postal code format, whether a region is required, and which shipping methods are available. When the country is missing or unsupported, those country-dependent checks are skipped, because there is no correct format to check against. In that situation, the postal code is still checked for being present, but not for its format; the region is not checked at all; and no method error is reported. The customer sees a single country error and fixes it first, and the other errors appear afterwards if they still apply.

The web shop and the app show a country drop-down, so they always send one of the four codes. The marketplace feed is the main source of unsupported values. One marketplace sends full country names for some sellers, and another sometimes sends orders from countries Northbank does not ship to at all. Those orders go to the hold queue, where an agent contacts the customer.

Adding a country is a large project: it needs a carrier contract, a postal code format, decisions on regions and methods, and translations. When it happens, the new code is added here together with every rule that depends on the country.
