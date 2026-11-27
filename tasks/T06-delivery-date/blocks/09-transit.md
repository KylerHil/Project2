## Transit days

After the ship date, the parcel spends a number of business days in transit with the carrier. The number depends on the service level and the zone, according to the following table, which comes from the carriers' contracted service levels:

| Service level | Zone 1 | Zone 2 | Zone 3 |
| --- | --- | --- | --- |
| `express` | 1 | 1 | see below |
| `standard` | 2 | 3 | 4 |
| `economy` | 4 | 6 | 8 |

Transit days are always counted in business days, and the count starts after the ship date: one transit day means the parcel arrives on the next business day after it ships, two transit days means the business day after that, and so on. The ship date itself never counts as a transit day, even though the parcel leaves the dock in the morning. Weekends and holidays in between are skipped and do not count.

For example, with no holidays, a standard parcel to zone 2 that ships on Wednesday 2026-04-15 is in transit on Thursday, Friday and Monday, and arrives on Monday 2026-04-20. An economy parcel to zone 1 shipping on Friday 2026-04-17 arrives four business days later, on Thursday 2026-04-23.

The table values are fixed in the code as constants. They change at most once a year, when carrier contracts are renewed, and a change is made by editing the table and its tests together. Do not read them from configuration or from the order.

Economy shipments are consolidated with other retailers' parcels at a regional hub, which is why economy is noticeably slower in zones 2 and 3. Standard shipments go directly from the warehouse to the carrier's local depots. Express shipments travel on an overnight network.

The carriers also offer timed deliveries and Saturday deliveries, but Fernbrook Supply does not sell them, so they are not modelled.
