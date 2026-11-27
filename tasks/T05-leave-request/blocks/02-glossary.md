## Glossary

- **Employee**: a person on the payroll of any practice, identified by an opaque `employeeId` string such as `"emp-04417"`. Locums and agency staff are not employees and never use Time Away.
- **Leave request**: one continuous absence that an employee asks for, from a start date to an end date. A request has exactly one leave type.
- **Leave type**: the kind of absence. The four types are `annual` (paid holiday), `sick` (self-certified or doctor-certified illness), `unpaid` (agreed unpaid time off) and `parental` (maternity, paternity, adoption and shared parental leave, which payroll treats the same way).
- **Policy**: the set of leave rules attached to an employment contract. Full-time clinical staff, part-time clinical staff, reception staff and head-office staff each have their own policy. The policy is resolved by the caller and passed in; this function never looks it up.
- **Submission date**: the calendar date on which the employee pressed the submit button, in the practice's local calendar. It is supplied by the server, never typed by the employee.
- **Notice**: how far ahead of the start of the absence the request was submitted.
- **Half day**: a request for only the morning or only the afternoon of a single day. Which half is chosen is recorded elsewhere and does not affect validation.
- **Payroll lock**: once payroll for a period has been calculated and sent to the bank, absences in that period can no longer be changed through Time Away. The lock moves forward every month.
- **Leave year**: the period over which allowances are counted. In Larkspur People every contract uses the calendar year, 1 January to 31 December.
- **Validation error**: one entry in the list returned by `validateLeaveRequest`, with a machine-readable `code` and a human-readable `message`.
- **Balance service**: a separate service that tracks how much allowance each employee has used and has left. It is not part of this function.
