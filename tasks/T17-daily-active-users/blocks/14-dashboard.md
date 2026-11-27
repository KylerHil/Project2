## Growth dashboard

The growth dashboard is the main consumer of DAU. Its headline chart shows the last ninety days as a line, with a seven-day rolling average drawn on top and the provisional days drawn with a dashed line. Product managers look at it every morning, and the weekly growth meeting starts by reviewing it.

Most dashboard views read the precomputed `dau_daily` table and do not call `dailyActiveUsers` at all. The exception is the custom range view, which lets an analyst pick a start and end date and optionally restrict the events to one mobile platform or one app version. Because those filters are applied to events before counting, the custom view loads the matching events from the event store, calls `dailyActiveUsers` directly with them and the full account export, and draws the result. This is why the function needs to be fast enough for interactive use on a few hundred thousand events.

The dashboard fills missing dates with zero when drawing charts, so a date omitted from the function's result appears as a gap at zero rather than breaking the line. It also computes the rolling average itself from the daily values; the function only ever returns individual days.

The dashboard displays numbers exactly as returned, without rounding or formatting beyond adding thousands separators. When the growth team compares DAU between two experiments, they rely on the numbers being exact and reproducible, because differences of a few hundred users can matter for a decision.

Requests for new dashboard features that would change what counts as active, for example "only count people who opened the app for at least ten seconds", are handled as changes to this module, not as dashboard filters. That rule was agreed after the rewrite, so that the definition of DAU lives in exactly one place. A request of that kind needs sign-off from the head of growth and the data platform team, and is announced in the analytics changelog before it ships.
