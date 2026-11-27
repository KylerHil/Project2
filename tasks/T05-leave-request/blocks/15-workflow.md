## Where validation fits in the workflow

A leave request goes through several stages. The employee fills in a draft in the portal or the app, which calls `validateLeaveRequest` as the draft changes and shows any problems inline. When the employee presses submit, the server calls the function again with the server-side submission date, because the client's idea of today cannot be trusted. Only if the result is empty is the request stored with status `pending` and placed in the manager's approval queue.

The manager then sees the request together with the practice's rota and the employee's remaining allowance. Approval and decline are manual decisions and are not modelled by this function. An approved request is sent to the rota planner, which removes the employee from the affected shifts, and to payroll at the next calculation.

Requests can be withdrawn by the employee or cancelled by the manager at any time before they start. Withdrawn and cancelled requests are never validated again. Edited requests are validated as if they were new, with the submission date of the edit, so editing an annual leave request a week before it starts can fail the notice rule even if the original request was submitted months earlier. This is deliberate: an edit is treated as a new request for notice purposes. Practice managers can still make urgent changes through head office.

The nightly consistency job exists because policies change. When a contract's notice period or allowed types change, open `pending` requests are re-validated with their original submission date and the new policy, and any that now fail are flagged for the manager rather than rejected automatically.

None of these stages are visible to `validateLeaveRequest`. It receives one request and one policy, and answers only the question of whether that request satisfies the rules. In particular it does not know whether it is being called for a draft, a submission, an edit or a nightly re-check.
