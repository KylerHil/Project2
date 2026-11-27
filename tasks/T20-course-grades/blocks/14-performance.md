## Performance

Sections are small by data processing standards. The largest lecture sections in the district have about 250 students, and a heavily assessed course might record 30 quizzes and 20 assignments in a term. The end-of-term batch job processes about 4,000 sections in one run, calling `courseGrades` once per section, and the whole run currently finishes in a few seconds.

Within these sizes, straightforward code is preferred over clever code. Computing each average with a single pass over the scores, building each row as a fresh object, and sorting the output rows once with a comparator are all well within budget. There is no need for incremental updates, memoization, typed arrays or any other optimization, and reviewers will ask for simpler code if such techniques appear in this module.

The gradebook page is the only caller that is sensitive to latency. It recalculates running grades in the browser every time an instructor finishes editing a cell, which can happen several times a second during fast data entry. Even there, a full recalculation of a 250-student section takes well under a millisecond on the slowest supported laptop, so the page does not debounce or cache results.

Do not add global caches keyed by student id or section. Grades must always reflect the scores passed in the current call, and a cache would risk showing an old grade after an instructor corrects a score. For the same reason, the function must not try to detect unchanged input and return a previous result.

Memory use is likewise not a concern. Creating small temporary arrays for each student is acceptable, and the returned rows are the only objects that need to outlive the call. The batch job releases each section's result after writing it to the report card file.

Performance tests are not part of the suite, because the sizes involved are too small for timing differences to matter.
