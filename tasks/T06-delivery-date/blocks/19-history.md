## Change history

- **v1.0** (2022): first version, embedded in the checkout page template. Estimates were a fixed number of calendar days per service level, without regard to weekends, which produced many complaints about parcels "promised" for a Sunday.
- **v1.1**: weekends excluded from transit; holidays still ignored.
- **v1.2**: holiday list introduced in the shop settings and passed to the estimate. Initially the list was sorted and deduplicated by the settings screen, but that screen was later replaced, and the function was changed to cope with unsorted and duplicated lists itself.
- **v1.3**: zones introduced when the shop started delivering to islands; transit days became a table by service level and zone instead of a single number per service level.
- **v1.4**: gift wrapping launched for the Christmas season, adding one business day before shipping.
- **v2.0** (2024): moved out of the checkout template into the `delivery-estimate` package so that the order service and the customer service tool could share it. A short-lived experiment folded live carrier performance into the estimate and was rolled back after a month.
- **v2.1**: express to zone 3 remapped to standard transit after the overnight network contract was renegotiated and islands were dropped from it.
- **v2.2**: removed a module-level cache of the parsed holiday list that kept using the previous year's holidays after the new year.
- **v2.3** (2025): date handling rewritten to use UTC day numbers after a daylight saving bug made estimates in late March and late October one day off on the server. Date library removed.
- **v2.4**: current version. Documentation rewritten around the individual steps of the estimate, and the test suite reorganized to match it.
