## Component weights

Each section has a weight for every component, entered by the instructor as part of the syllabus settings. Weights are non-negative numbers. Instructors usually enter them as fractions that add up to one, such as `0.2`, `0.4` and `0.4`, but the settings page also accepts whole numbers such as `20`, `40` and `40`, and older sections imported from the previous system sometimes have weights that add up to something other than one or one hundred. `courseGrades` must therefore never assume a particular total.

The final percentage is a weighted mean of the component values that are available for the student: each available component value is multiplied by its weight, the products are added, and the sum is divided by the total weight of those same available components. Because of this division, the weights `0.2/0.4/0.4` and `20/40/40` always give the same result, and instructors never have to think about the scale.

A weight of zero means the component does not count toward the final grade for that section. Some instructors use this for practice work they want to record without grading it. A component with zero weight contributes nothing to the weighted sum and nothing to the total weight, but its value is still calculated and still reported in the row, because students like to see it.

If the total weight of the available components is zero, either because the student has no scores at all or because every component that has scores carries zero weight, there is nothing to average. In that case the final percentage is `0` and the letter grade is `"F"`. Advisors see these rows on the at-risk report and follow up with the student directly.

Weights are not validated by `courseGrades`; the settings page rejects negative values before they are stored.

Weights apply to the whole section and are the same for every student in it; there are no per-student weights in Markwell.
