## Leave year boundary

Allowances in Larkspur People are counted per calendar year, and the balance service closes each year in early January, carrying over unused days according to the contract. To keep that process simple, a single leave request must lie entirely within one leave year.

If the year part of `startDate` differs from the year part of `endDate`, the function reports an error with code `"CROSSES_YEAR"`. For example, a request from 2026-12-28 to 2027-01-02 is rejected, and the employee is asked to split it into one request ending on 2026-12-31 and another starting on 2027-01-01. A request from 2026-12-31 to 2026-12-31 is fine, and so is one from 2027-01-01 to 2027-01-05.

This rule applies to every leave type. Head office asked for parental leave to be exempt, because long parental absences often span the new year, but payroll needs separate requests per year for statutory pay reporting, so the exemption was declined. Head office now enters parental leave as one request per year, which the reporting team prefers anyway.

`"CROSSES_YEAR"` does not stop the other checks. A request can cross the year and also lack notice; both errors are reported.

The comparison only needs the first four characters of each date string, since both dates are already known to be valid by the time this rule runs. There is no need to parse anything else. The leave year is the calendar year for every contract today. If a contract with a different leave year is ever introduced, the policy will gain a field for it and this rule will be revisited; until then, do not add configuration for it.

The error message should explain how to fix the request, for example `"leave cannot run past 31 December; please split it into two requests"`, because employees often do not know about the carry-over process and are surprised by the rejection around the holidays.
