## Business hours

The SLA clock only runs while the desk is staffed. Saturdays and Sundays are never business days, for any desk, because no engineers are scheduled at weekends and weekend coverage is not part of any customer contract. On a business day, business hours run from 09:00 up to 17:00 desk-local time, which is minute 540 up to minute 1020. A business day therefore contains exactly 480 SLA minutes, and no business day is ever shorter or longer than that, including the days before and after a weekend.

The interval is half-open. Minute 540 is the first SLA minute of the day, and minute 1020 is the end of the day: the last minute that counts is the one that begins at 16:59 and ends at 17:00. A ticket opened at exactly 17:00 (minute 1020) is opened after business hours, and a ticket opened at exactly 09:00 (minute 540) is opened at the start of business hours.

Lunch breaks, team meetings and individual engineers' schedules do not affect the SLA clock. Contracts promise response times in business hours, not in hours during which a particular engineer is free, so every minute from 09:00 to 17:00 on a business day counts, regardless of who is actually working at that moment. The desk staffing plan is the operations team's problem, not this function's.

The same business hours apply to all three desks and to both support plans. Earlier versions of the contract template offered extended hours to some premium customers, but those contracts have expired and the option no longer exists. If extended hours ever come back, the business hours will become a field of the desk calendar; until then they are fixed values in this module, and they should be defined as named constants near the top of the file rather than as numbers repeated throughout the code.
