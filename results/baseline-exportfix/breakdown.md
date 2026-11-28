# Breakdown: baseline-exportfix (post-hoc, descriptive)

## Outcomes by key position

| outcome | 1 | 5 | 10 | 15 | 20 | total |
|---|---|---|---|---|---|---|
| both_fail | 8 | 4 | 10 | 9 | 6 | 37 |
| compile_error | 5 | 2 | 1 | 3 | 3 | 14 |
| general_fail | 9 | 13 | 11 | 13 | 10 | 56 |
| key_fail | 14 | 16 | 9 | 8 | 8 | 55 |
| pass | 23 | 25 | 28 | 27 | 33 | 136 |
| timeout | 1 | 0 | 1 | 0 | 0 | 2 |

## Compile errors by category

| category | 1 | 5 | 10 | 15 | 20 | total |
|---|---|---|---|---|---|---|
| other type error | 3 | 2 | 1 | 3 | 3 | 12 |
| undefined name | 2 | 0 | 0 | 0 | 0 | 2 |

## Key passes per task (out of 3) by key position

| task | 1 | 5 | 10 | 15 | 20 | total |
|---|---|---|---|---|---|---|
| T01-username-check | 3 | 3 | 3 | 3 | 3 | 15 |
| T02-password-policy | 3 | 3 | 3 | 3 | 3 | 15 |
| T03-shipping-address | 0 | 1 | 0 | 0 | 0 | 1 |
| T04-upload-filename | 0 | 1 | 1 | 3 | 3 | 8 |
| T05-leave-request | 3 | 0 | 3 | 3 | 3 | 12 |
| T06-delivery-date | 0 | 3 | 0 | 1 | 2 | 6 |
| T07-monthly-recurrence | 1 | 3 | 3 | 2 | 3 | 12 |
| T08-shift-rest | 0 | 0 | 1 | 0 | 2 | 3 |
| T09-sla-deadline | 0 | 1 | 1 | 2 | 1 | 5 |
| T10-quiet-hours | 0 | 0 | 1 | 1 | 0 | 2 |
| T11-csv-records | 3 | 3 | 2 | 2 | 1 | 11 |
| T12-slugify | 2 | 2 | 2 | 2 | 3 | 11 |
| T13-phone-normalize | 0 | 0 | 3 | 1 | 0 | 4 |
| T14-flatten-config | 3 | 3 | 3 | 3 | 3 | 15 |
| T15-camel-payload | 0 | 0 | 0 | 0 | 1 | 1 |
| T16-invoice-totals | 3 | 3 | 3 | 3 | 3 | 15 |
| T17-daily-active-users | 3 | 3 | 3 | 3 | 3 | 15 |
| T18-latency-median | 3 | 3 | 2 | 3 | 3 | 14 |
| T19-stock-levels | 3 | 3 | 3 | 3 | 3 | 15 |
| T20-course-grades | 2 | 3 | 2 | 2 | 3 | 12 |

Tasks with the same result at every position (all 3 or all 0): T01-username-check, T02-password-policy, T14-flatten-config, T16-invoice-totals, T17-daily-active-users, T19-stock-levels.

## Agreement across repeats (keyPass)

72 of 100 task x position cells have all 3 repeats agreeing; 28 are mixed.

|  | 1 | 5 | 10 | 15 | 20 |
|---|---|---|---|---|---|
| mixed cells | 3 | 4 | 8 | 8 | 5 |

## Key failures among compiled outputs

*ignored*: no trace of the key rule's distinctive constant, error code or field in the code. *attempted*: the rule is present but the key tests still fail.

|  | 1 | 5 | 10 | 15 | 20 | total |
|---|---|---|---|---|---|---|
| ignored | 10 | 10 | 3 | 4 | 5 | 32 |
| attempted | 12 | 10 | 16 | 13 | 9 | 60 |

| task | ignored | attempted |
|---|---|---|
| T03-shipping-address | 0 | 11 |
| T04-upload-filename | 0 | 6 |
| T05-leave-request | 3 | 0 |
| T06-delivery-date | 0 | 7 |
| T08-shift-rest | 0 | 12 |
| T09-sla-deadline | 0 | 8 |
| T10-quiet-hours | 8 | 5 |
| T11-csv-records | 0 | 4 |
| T12-slugify | 1 | 3 |
| T13-phone-normalize | 8 | 1 |
| T15-camel-payload | 11 | 2 |
| T18-latency-median | 1 | 0 |
| T20-course-grades | 0 | 1 |
