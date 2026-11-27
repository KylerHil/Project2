## International-format numbers

For a number in international format, the function determines the country from the digits themselves. It tests the distinct calling codes from the country table against the beginning of the digit string. If one of them matches, the calling code is removed and the remaining digits are the candidate national significant number. If none matches, the result is `null`.

When the calling code is `1`, the number belongs to the shared North American plan and the length and validity rules for the United States and Canada apply. Those two rows have identical rules, so the function does not need to decide which of the two countries the number is in, and it must not try to. The output for `+1 604 555 0199` is `+16045550199` regardless of whether the default country is `US`, `CA` or one of the other supported countries.

The trunk prefix is not removed from the national significant number of an international-format number. A trunk prefix after the calling code is a common mistake (people write `+44 (0)20 7946 0018` because that is how it appears on many British letterheads), but after separator removal it leaves a national significant number that starts with `0`, and the validity rules reject that. We decided against silently accepting this form because the same shape is produced by several data-entry bugs that we would rather surface as `null`.

After the calling code has been identified, the remaining checks are identical to those for national-format numbers: the national significant number must have an allowed length for the matched country and must satisfy the leading-digit rule. The output is built in the same way: a plus sign, the calling code, and the national significant number. This means a number has exactly one normalised form whichever way it was written, which is what the deduplication logic in the order service depends on.

International-format numbers for countries outside the table, such as `+33 1 23 45 67 89` for France, return `null` even though they are well-formed. Supporting a new country is a deliberate product decision, never a side effect.
