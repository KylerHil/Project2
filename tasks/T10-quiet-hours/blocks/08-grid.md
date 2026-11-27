## Five-minute delivery grid

The notification service sends reminders in batches every five minutes, at local minutes that are multiples of five. To make it clear which batch a reminder belongs to, and to keep the stored delivery times consistent between clients, every computed starting point is placed on this grid by rounding it down to the nearest multiple of 5. Rounding is always downwards, so a reminder is never later than the user asked for: a starting point of 14:13 becomes 14:10, and 14:10 stays 14:10.

In integer arithmetic this is `start - (start % 5)`. Because local minutes are non-negative, the remainder is never negative and no special handling is needed for small values.

Most lead times offered by the settings screen are multiples of five, and most events start on a multiple of five, so in practice rounding rarely changes anything. It matters for imported events, which often have start times such as 09:07 copied from other systems, and for custom lead times typed in by users, such as 12 minutes.

Rounding applies to the starting point computed from the event, whether it came from the lead time of a timed event or from the evening-before rule of an all-day event. It does not apply to the creation time: when the creation time rule replaces the starting point with the event's creation time, the creation time is used exactly as it is, even if it is not a multiple of five. In that case the reminder is delivered with the next batch, and the notification service handles that without any help from this function.

The order matters and must be followed exactly: first compute the starting point, then round it down to the grid, then apply the creation time rule. Rounding after the creation time rule could produce a time before the event existed, which the creation time rule exists to prevent.
