## Address model

An `Address` has eight string fields: `recipient`, `line1`, `line2`, `city`, `region`, `postalCode`, `country` and `phone`. Every field is always present. An empty string means the customer did not provide a value, and callers never pass `null` or leave a field out. This convention comes from the database, where all address columns are non-null text columns with an empty default.

The values are exactly what the customer typed in the web shop or the app, or what the marketplace sent. They may contain leading or trailing spaces, mixed letter case, and in the case of the marketplace feed, values that clearly belong to a different field. The function does not try to move values between fields or guess what the customer meant. It checks each field according to the rules and reports what is wrong.

The `country` field holds a country code, and many rules depend on it: which postal code format applies, whether a region is needed, and which shipping methods are offered. The `phone` field is free text that the customer typed; it may contain spaces, parentheses, hyphens and a leading plus sign.

The function receives the address as a read-only input. It must not modify any field of the object, even to trim a value, because the same object is later stored on the order exactly as the customer entered it. Customer service agents need to see the original input when they talk to the customer about a problem.

The address model has no separate fields for house number, street name, apartment or company name. Earlier versions of the checkout tried to split addresses into those parts, but the formats differ too much between the four countries, and the carriers only need the lines as printed. Keeping two free address lines is simpler, matches the label layout, and is what all three carriers accept in their APIs.
