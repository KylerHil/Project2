## Time values

All times in Rosterly are integers counting minutes since the roster epoch, which is Monday 2024-01-01 at 00:00 in the homes' local time. For example, 0 is that Monday at midnight, 420 is 07:00 the same day, and 1,440 is midnight at the start of Tuesday 2024-01-02. The roster service converts between these values and calendar dates and times, including the handling of daylight saving changes, before calling the function, so `canAssignShift` never deals with dates, time zones or clocks. It works purely with integer arithmetic on minutes.

A shift occupies the time from its `start` up to its `end`. Its length in minutes is `end - start`. A typical day shift runs from 07:00 to 15:00 and is 480 minutes long; a long day runs from 07:00 to 19:30, 750 minutes; a night shift runs from 19:30 to 07:30 the next morning, 720 minutes. Shifts can be any length, and some homes use short shifts of 3 or 4 hours for mealtimes.

Roster weeks run from Monday 00:00 to the following Monday 00:00. Because the epoch is itself a Monday at midnight, the roster week containing a time `t` has the number `Math.floor(t / 10080)`, where 10,080 is the number of minutes in a week. Week 0 is the week starting 2024-01-01, week 1 starts on 2024-01-08, and so on. Times before the epoch do not occur.

The same unit is used for unavailability periods. A worker who cannot work on Tuesday mornings until 10:00 has a period from the Tuesday's midnight to 10:00 for each affected week; recurring patterns are expanded into individual periods by the staff app before they reach the function.

Never read the current time inside the function. Whether a shift is in the past or the future does not affect whether it may be assigned; past shifts are corrected after the fact through the same check.
