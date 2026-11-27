## Business days

A business day is a date that is a weekday, Monday to Friday, and that is not listed in the order's `holidays`. Saturdays and Sundays are never business days, whatever the holiday list says. Every other date is a business day.

All the steps of the estimate move in business days. The warehouse does not pick or pack on non-business days, carriers do not collect from the loading dock or deliver on them, and a non-business day never counts towards transit time. The delivery date returned by the function is therefore always a business day.

Two operations come up repeatedly, and it is worth writing a small helper for each:

- the first business day on or after a date: if the date itself is a business day, it is the answer; otherwise move forward one day at a time until a business day is found;
- the next business day after a date: move forward at least one day, and continue until a business day is found. This is used whenever a step takes a whole business day, such as one day of transit.

For example, with no holidays, the first business day on or after Saturday 2026-04-18 is Monday 2026-04-20, and so is the next business day after Friday 2026-04-17. The first business day on or after Wednesday 2026-04-15 is that Wednesday itself, while the next business day after it is Thursday 2026-04-16.

When holidays are present, both operations simply skip them in the same way as weekends. If Monday 2026-04-20 were a holiday, the next business day after Friday 2026-04-17 would be Tuesday 2026-04-21.

The warehouse does run a small skeleton crew on some Saturdays during the spring peak, but that crew only processes returns and never ships orders, so Saturdays remain non-business days for every calculation here.
