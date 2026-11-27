## One error per field

Each field produces at most one error, and the method produces at most one error. When several problems apply to the same field, the most basic one is reported and the others are left out. The rules for each field define what is checked; this section summarizes how they combine.

For every field, the checks happen in this order, and the first problem found is the one reported:

1. The field is required in this situation but empty after trimming: `REQUIRED`.
2. The field has a length limit and the trimmed value is longer: `TOO_LONG`.
3. Any rule about the content or shape of the field's value.

An optional field that is empty is simply skipped: no length, format or content check runs on it. For example, an empty `line2` never produces an error, and an empty `phone` produces an error only when the method needs a phone number.

Errors for different fields are independent. A missing recipient does not stop the postal code from being checked, and a bad phone number does not stop the method from being checked. The only cross-field dependency is the country: when it is missing or unsupported, the postal code format, the region and the method are not checked, as the rules for those fields describe. The country's own error is still reported in its normal position in the field order.

This design came from usability testing in the web shop. Showing two messages under the same input confused customers, who tried to fix both at once and often made the value worse. Showing one message per input, starting with the most basic problem, let them fix the address in one or two attempts.

The marketplace import benefits as well. Agents working through the hold queue see a short list with one line per field, and the warehouse dashboard can count the most common problem per field without double counting.
