## Allowed leave types

Each policy lists the leave types that its contract may request through Time Away in `allowedTypes`. If the request's `type` is not in that list, the function reports an error with code `"TYPE_NOT_ALLOWED"`. The message should mention the type, for example `"parental leave cannot be requested on this contract"`.

The check is an exact match on the type string. The list is not sorted, may be in any order, and in rare cases contains the same type twice because the policy table was edited by hand; duplicates make no difference. An empty `allowedTypes` list is legal and means that no leave at all can be requested through the system. That configuration is used for honorary positions and for employees on a contract that is about to be transferred, and every request on such a contract gets `"TYPE_NOT_ALLOWED"`.

Unlike the invalid-date and date-order errors, `"TYPE_NOT_ALLOWED"` does not stop the other checks. An employee who picked the wrong type and also gave too little notice sees both problems at once, which saves a round trip. This matters most in the bulk import, where a practice manager may have hundreds of rows to correct and wants every problem with a row listed together.

Leave types matter for a few other rules. Sick leave and parental leave are not planned in the usual sense, so they are exempt from the notice period, while annual and unpaid leave are not. Parental leave is still validated by this function even though most parental leave is entered by head office rather than by the employee; head office uses the same portal and sees the same errors.

The type also determines how payroll later treats the absence, but none of that is visible here. In particular, the function does not convert between types: a request entered as `unpaid` on a contract that only allows `annual` and `sick` is rejected rather than turned into annual leave.
