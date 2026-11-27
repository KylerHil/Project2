## Timed events

For a timed event, the starting point of the calculation is the event's start minus its lead time: `startsAt - lead`. If the event starts at local minute 1,000,870 (14:30 on some day) and the lead time is 15, the starting point is 1,000,855 (14:15). If the lead time is 0, the starting point is the start of the event itself.

The lead time may be larger than one day. A deadline with a lead time of 1440 has its reminder at the same minute of the day, one day earlier. A lead time of 2880 means two days before, and so on. The subtraction is plain integer arithmetic on local minutes; it does not need to know about days, weekdays or months.

The starting point is not yet the delivery time. Other rules in this specification adjust it, for example by placing it on the five-minute delivery grid and by keeping it from falling before the event's creation time. Those rules do not depend on the event kind and apply equally to meetings, deadlines and birthdays.

Users often ask whether reminders take travel time into account, or whether a meeting with a video link should be reminded earlier than one in the same building. They do not. Tempo's reminders are deliberately predictable: the user chooses a lead time and gets exactly that, subject to the documented adjustments. Features such as travel-time alerts were discussed and rejected because they made reminders harder to understand.

Events with a duration are not special either. The interface does not include an end time, because reminders are always about the start of an event. A reminder for an event that has already ended is still computed in the same way, and the notification service decides whether to deliver it. Long events, such as a three-day conference entered as a timed event, are reminded once, before their start, exactly like a short meeting.
