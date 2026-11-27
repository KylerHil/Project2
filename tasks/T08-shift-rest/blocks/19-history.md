## Change history

- **v1.0** (2022): Rosterly launched in four pilot homes. The assignment check covered roles and double booking only; everything else was left to managers.
- **v1.1**: cancelled shifts ignored, after managers found that cancelling a shift did not free the worker for another one.
- **v1.2**: unavailability from the staff app checked, so that workers no longer had to phone managers to point out clashes with childcare and second jobs.
- **v1.3**: weekly limits from contracts added. Shifts were initially split at midnight between weeks; this was changed in the same release to attribute each shift to the week in which it starts, matching payroll.
- **v2.0** (2023): the check moved into the `roster-rules` package and shared by the roster board, the new gap filler and the server-side save. Previously the board and the server had separate copies that disagreed about secondary roles and cancelled shifts.
- **v2.1**: edits of assigned shifts no longer clash with their own stored version; existing shifts with the candidate's id are ignored.
- **v2.2**: the result changed from a single boolean to `{ ok, reasons }` so that managers could see why an assignment was refused. All broken rules are now reported together.
- **v2.3** (2024): the swap workflow added. The decision was taken to keep swap logic in the workflow rather than adding a swap mode to the check.
- **v2.4**: removed a module-level cache of active shifts per worker that the gap filler had introduced, after it kept using cancelled shifts.
- **v2.5** (2025): current version. Documentation rewritten around the individual rules, with one section per rule, and the test suite reorganized to match, so that each documented rule has its own group of tests.
