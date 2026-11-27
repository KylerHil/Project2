## Letters and digits

Every password must contain at least one letter and at least one digit. A candidate without any letter produces `NO_LETTER`. A candidate without any ASCII digit `0` to `9` produces `NO_DIGIT`. Both codes can appear together, for example for a password made only of punctuation and spaces.

A letter is any Unicode letter, not only the ASCII letters `a` to `z` and `A` to `Z`. Ledgerly has customers in Norway, Germany and Poland, and their staff often use letters such as `ø`, `ß` or `ł`. In TypeScript, the Unicode property escape `\p{L}` with the `u` flag matches exactly the characters that count as letters for this rule. Accented letters, letters from other scripts, and both uppercase and lowercase letters all count.

Digits are only the ten ASCII digits. Digits from other scripts, such as Arabic-Indic digits, and characters such as superscript numbers are not counted as digits for this rule. They are not forbidden either; they simply do not satisfy the digit requirement. In practice, every keyboard that Ledgerly users have reported using has the ASCII digits available.

There is no requirement for a mix of uppercase and lowercase letters. The security team removed that rule because it pushed users toward predictable patterns like a capital first letter, and because it did not reduce account takeovers in the two years it was in force. Users may choose an all-lowercase password, as long as it meets the other rules.

These checks look at the candidate as a whole. Where the letter or digit appears does not matter: at the start, in the middle or at the end are all fine. The checks do not care how many letters or digits there are beyond the first one of each. They also do not look at the context; a letter that comes from the username still counts as a letter, even if the candidate is then rejected for containing the username.
