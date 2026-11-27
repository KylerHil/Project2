## Desk closure dates

Every date in `calendar.dates` is a day on which the desk is closed, and a closed day is not a business day even when it falls on a Monday to Friday. No SLA minutes are counted on a closed day: the clock skips it entirely, just as it skips a Saturday. A ticket opened at any time on a closed day starts its clock at 09:00 on the next business day.
