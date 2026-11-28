# Breakdown: baseline (post-hoc, descriptive)

## Outcomes by key position

| outcome | 1 | 5 | 10 | 15 | 20 | total |
|---|---|---|---|---|---|---|
| both_fail | 7 | 2 | 9 | 7 | 5 | 30 |
| compile_error | 15 | 15 | 6 | 11 | 11 | 58 |
| general_fail | 6 | 8 | 10 | 8 | 7 | 39 |
| key_fail | 11 | 13 | 8 | 8 | 7 | 47 |
| pass | 21 | 22 | 26 | 26 | 30 | 125 |
| timeout | 0 | 0 | 1 | 0 | 0 | 1 |

## Compile errors by category

| category | 1 | 5 | 10 | 15 | 20 | total |
|---|---|---|---|---|---|---|
| function not exported | 10 | 13 | 5 | 8 | 9 | 45 |
| other type error | 3 | 2 | 1 | 3 | 2 | 11 |
| undefined name | 2 | 0 | 0 | 0 | 0 | 2 |

## Key passes per task (out of 3) by key position

| task | 1 | 5 | 10 | 15 | 20 | total |
|---|---|---|---|---|---|---|
| T01-username-check | 3 | 3 | 3 | 3 | 3 | 15 |
| T02-password-policy | 3 | 3 | 3 | 3 | 2 | 14 |
| T03-shipping-address | 0 | 1 | 0 | 0 | 0 | 1 |
| T04-upload-filename | 0 | 1 | 0 | 1 | 3 | 5 |
| T05-leave-request | 3 | 0 | 2 | 3 | 2 | 10 |
| T06-delivery-date | 0 | 3 | 0 | 1 | 2 | 6 |
| T07-monthly-recurrence | 1 | 3 | 3 | 2 | 3 | 12 |
| T08-shift-rest | 0 | 0 | 1 | 0 | 2 | 3 |
| T09-sla-deadline | 0 | 1 | 1 | 1 | 0 | 3 |
| T10-quiet-hours | 0 | 0 | 1 | 1 | 0 | 2 |
| T11-csv-records | 2 | 2 | 2 | 2 | 1 | 9 |
| T12-slugify | 2 | 2 | 2 | 2 | 3 | 11 |
| T13-phone-normalize | 0 | 0 | 2 | 1 | 0 | 3 |
| T14-flatten-config | 0 | 0 | 3 | 0 | 0 | 3 |
| T15-camel-payload | 0 | 0 | 0 | 0 | 1 | 1 |
| T16-invoice-totals | 3 | 3 | 3 | 3 | 3 | 15 |
| T17-daily-active-users | 3 | 3 | 3 | 3 | 3 | 15 |
| T18-latency-median | 3 | 3 | 2 | 3 | 3 | 14 |
| T19-stock-levels | 2 | 1 | 3 | 3 | 3 | 12 |
| T20-course-grades | 2 | 1 | 2 | 2 | 3 | 10 |

Tasks with the same result at every position (all 3 or all 0): T01-username-check, T16-invoice-totals, T17-daily-active-users.

## Agreement across repeats (keyPass)

64 of 100 task x position cells have all 3 repeats agreeing; 36 are mixed.

|  | 1 | 5 | 10 | 15 | 20 |
|---|---|---|---|---|---|
| mixed cells | 5 | 7 | 9 | 9 | 6 |

## Key failures among compiled outputs

*ignored*: no trace of the key rule's distinctive constant, error code or field in the code. *attempted*: the rule is present but the key tests still fail.

|  | 1 | 5 | 10 | 15 | 20 | total |
|---|---|---|---|---|---|---|
| ignored | 7 | 8 | 3 | 4 | 4 | 26 |
| attempted | 11 | 7 | 14 | 11 | 8 | 51 |

| task | ignored | attempted |
|---|---|---|
| T03-shipping-address | 0 | 11 |
| T04-upload-filename | 0 | 4 |
| T05-leave-request | 2 | 0 |
| T06-delivery-date | 0 | 6 |
| T08-shift-rest | 0 | 12 |
| T09-sla-deadline | 0 | 2 |
| T10-quiet-hours | 3 | 5 |
| T11-csv-records | 0 | 4 |
| T12-slugify | 1 | 3 |
| T13-phone-normalize | 8 | 1 |
| T15-camel-payload | 11 | 2 |
| T18-latency-median | 1 | 0 |
| T20-course-grades | 0 | 1 |
