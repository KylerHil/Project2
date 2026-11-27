## Whitespace at the edges

A password must not begin or end with whitespace. If the first character or the last character of the candidate is whitespace, the result includes `EDGE_WHITESPACE`. Whitespace has the same meaning here as elsewhere in the policy: any character matched by `\s` in a regular expression with the `u` flag. This includes the ordinary space, tab characters, line breaks and non-breaking spaces.

Whitespace inside the password is allowed. Passphrases made of several words separated by single spaces are common, and the security team encourages them. A password with a space in the middle, such as `Harbour 7 Ledger`, does not produce this code. Only the very first and the very last character are examined by this rule. A candidate that both starts and ends with whitespace still produces the code once.

The rule exists because leading and trailing whitespace caused a steady trickle of lockouts. Users copied a password from a password manager or from an email, picked up a trailing space, and set that as their password. Later they typed it without the space and could not sign in. Some mobile keyboards also add a space automatically after a word, which led to the same problem. Rejecting edge whitespace at the time the password is chosen turned out to be friendlier than trimming silently, because silent trimming would make two different typed passwords equivalent without the user knowing.

The function does not trim the candidate before running any rule. The length rule counts any leading or trailing whitespace, and the other rules see the whitespace as well. Trimming is also not done by callers: the front end sends exactly what is in the field, and the reset and invitation flows pass the submitted value through unchanged.

An empty candidate has no first or last character, so it does not produce `EDGE_WHITESPACE`. It is reported as too short and missing a letter and a digit instead.
