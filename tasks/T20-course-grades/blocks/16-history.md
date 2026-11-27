## Change history

- **v1.0**: first version of the `grading` package, extracted from the gradebook page so the report card exporter could share the calculation. Weights had to add up to exactly one, and the function threw an error otherwise.
- **v1.1**: weights may use any scale. The final percentage is divided by the total weight, so `20/40/40` and `0.2/0.4/0.4` behave the same. The error for weights that do not add up to one was removed.
- **v1.2**: withdrawn students are excluded from the output. Before this change they appeared with an F, and the registrar sync had to filter them out by hand.
- **v1.3**: auditors are excluded from the output as well, after a semester in which several auditors received letter grades on their records and had to be corrected manually.
- **v2.0**: unavailable components are left out of the calculation instead of counting as zero. This change was made after complaints about running grades early in the term. Rows gained the three component fields so the front end could show them.
- **v2.1**: rows are sorted by final percentage, then name, then id. The previous version returned rows in roster order, which made successive report card files hard to compare.
- **v2.2**: component averages in the row are rounded to one decimal place, matching the final percentage. The final percentage is still computed from unrounded values.
- **v2.3**: the letter grade is derived from the rounded final percentage, following the academic senate decision on borderline grades.
- **v2.4**: the package was converted to ES modules and TypeScript strict mode, with no change in behaviour.

Each version is tagged in the repository and recorded in the release notes that the academic technology office sends to department chairs. Behaviour changes are always announced at least one term in advance, so that instructors can update their syllabi if needed.

Older versions are no longer deployed anywhere, and no caller depends on any of the earlier behaviour described here.
