## Interval

`intervalMonths` is the distance between consecutive candidate months. After the first candidate month, each following candidate month is exactly `intervalMonths` months after the previous one. An interval of 1 visits every month, 2 every other month, 3 every quarter, 6 every half year and 12 once a year, always in the same month of the year as the start date.

The interval is applied to months, not to dates or to numbers of days. A monthly schedule does not mean "every 30 days" or "every four weeks", and occurrences are not computed by adding a number of days to the previous occurrence. Each candidate month is computed from the first one, and its occurrence date is then worked out within that month from the chosen day of month. The month index representation makes this simple: candidate month `k`, counting from zero, has index `firstIndex + k * intervalMonths`.

Year boundaries need no special treatment. A schedule with an interval of 5 starting in October 2026 visits October 2026, March 2027, August 2027, January 2028, and so on.

Long intervals are legal. An interval of 24 visits one month every two years; an interval of 60 is accepted too, though nobody has used it. Very long intervals interact with the horizon described for long schedules, which is measured in candidate months rather than in calendar months, so that a schedule with a long interval can still produce its requested number of dates.

The interval cannot change during the life of a schedule. When a business owner changes the interval in the editor, Hollis ends the old schedule and creates a new one with a new start date, so a single rule never mixes intervals.

Daily and weekly intervals are not expressed with this field. They belong to the weekly schedule type, which has its own function and documentation.
