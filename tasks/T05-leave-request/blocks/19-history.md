## Change history

- **v1.0** (2023): first release of Time Away for twelve pilot practices. Validation covered only date validity, date order and allowed leave types. Notice was checked by managers by hand.
- **v1.1**: notice period added for annual leave, with a single chain-wide value of 14 days.
- **v1.2**: notice period moved onto the policy so that clinical and head-office contracts could have their own values. Unpaid leave brought under the notice rule after practices reported unpaid days being requested the evening before.
- **v1.3**: half-day requests introduced, together with the rule that a half day must start and end on the same date. Before this, half days were entered as full days and corrected in payroll.
- **v1.4**: payroll lock added after a month in which 40 backdated annual leave requests changed payslips that had already been paid. Sick leave was briefly exempt from the lock, but the exemption was removed in the following release because it caused the same problem.
- **v1.5**: leave year boundary rule added together with the new carry-over process in the balance service.
- **v2.0** (2025): rules consolidated into the single function `validateLeaveRequest`, shared by the portal, the mobile app, the bulk import and the nightly consistency job. Previously the mobile app had its own copy of the rules, which had fallen behind. Errors changed from a single string to a list of `{ code, message }` objects so that all problems with a request could be shown together.
- **v2.1**: date validity tightened to reject single-digit months and days, which some old tablets produced, and to stop silently turning dates such as 31 April into 1 May.
- **v2.2**: current version. Documentation rewritten, tests reorganized around the documented rules, and the nightly consistency job switched to the shared function.
