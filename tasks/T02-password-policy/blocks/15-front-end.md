## Front end messages

The front end maps each code to a short message in the user's language. The messages are kept in the translation files of the web app, not in the identity service, so they can be changed without a backend deploy. Examples of the English messages are "At least 10 characters" for `TOO_SHORT` (with the number taken from the role), "Include a number" for `NO_DIGIT`, "Remove spaces at the start or end" for `EDGE_WHITESPACE`, and "Don't use your username" for `CONTAINS_USERNAME`.

The checklist under the password field shows one line per code returned by the endpoint. Lines are shown in the same order as the array, which is why the function's output order is fixed. When the array is empty, the checklist collapses and a green tick appears next to the field. The submit button is disabled while the latest response contains any code.

Next to the checklist there is a strength meter with five bars. It is computed in the browser by a separate library that estimates how long a password would take to guess. The meter is only a hint: a password with three bars can be accepted if the policy allows it, and a password with five bars can still be rejected if it breaks a rule, for example by containing the username. Support receives occasional questions about this difference. The answer is that the policy decides, and the meter is guidance.

The identity service has no knowledge of the meter and must not try to reproduce it. Adding a strength score to the result was discussed and rejected, because two different strength estimates in the same form would confuse users more than they would help.

The front end never displays the candidate itself in any message. Error messages refer to the rule, not to the part of the password that broke it. This avoids showing parts of a password on screen, where they might be seen by someone standing nearby or captured in a screen recording shared with support.
