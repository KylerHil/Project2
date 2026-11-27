## Same-day cut-off

The warehouse stops accepting work for the current day at 15:00 local time. An order placed at or after 15:00 (an `orderMinute` of 900 or more) is treated as if it had been placed on the next business day after `orderDate`, and every later step of the estimate starts from that date. An order placed before 15:00 keeps its `orderDate`. For example, an order placed at exactly 15:00 on a Monday is handled as a Tuesday order.
