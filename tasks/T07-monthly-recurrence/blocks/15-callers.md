## Callers

Three parts of Hollis call `expandMonthly`.

The **schedule editor** shows a preview of the next twelve invoice dates as the business owner fills in the form. It calls the function with the rule as currently entered and a count of 12, and lists the dates under the form, formatted for the business's locale. If the function throws a `RangeError` because a number in the form is invalid, the editor shows the error message next to the field and hides the preview. If fewer than twelve dates come back, the preview ends with a note that the schedule finishes after the last date shown.

The **nightly invoicing job** runs shortly after midnight in each business's region. For each active schedule, it expands the rule with a count of 24 and checks whether any occurrence equals today's date in the business's calendar. If one does, it creates an invoice dated today and records the next occurrence after today as the schedule's next invoice date. The job never asks the function about today directly; it compares dates itself.

The **cash-flow forecast** expands every active schedule of a business with a count of 60, multiplies each occurrence by the schedule's invoice amount, and groups the results by month to draw a chart of expected income for the coming years. It discards occurrences before today and after the forecast window.

All three callers rely on receiving the same dates for the same rule. A business owner who sees an invoice date in the preview expects the invoice to be issued on exactly that date and expects the forecast to include it, and support tickets about mismatches between these screens were common before they were made to share one function.

The public API also exposes the function as `GET /schedules/:id/occurrences?count=N`, which returns the result as a JSON array.
