## The plus sign

The plus sign is the one non-digit character that carries meaning. A cleaned string that begins with `+` is in international format, and the digits after it start with the country calling code. The plus sign must be the very first character of the cleaned string. Because separators are removed before this check, an input such as `" + 44 20 7946 0018"` is accepted: after trimming and separator removal it begins with `+44`.

A plus sign anywhere else in the cleaned string makes the whole input invalid, and the function returns `null`. Examples that must be rejected are `44+2079460018`, `+44+2079460018` and `2079460018+`. These shapes come from spreadsheet exports where a formula or a concatenation went wrong, and there is no safe way to recover the intended number from them. Two plus signs at the start, as in `++442079460018`, are also rejected, since only one plus sign may appear in total.

When the cleaned string begins with a plus sign, the default country plays no part in deciding which country the number belongs to. The calling code in the input wins, even if it disagrees with the country the order ships to. Customers regularly give a mobile number from their home country while having a parcel delivered somewhere else, and those numbers are perfectly valid recipients. For example, with default country `DE`, the input `+44 7700 900123` normalises to `+447700900123`.

The default country is still validated in that case, however. An unsupported or malformed default country makes the function return `null` regardless of the shape of the number, so that a caller bug in passing the country is noticed immediately instead of only for some of the customers.

The plus sign in the output is always present and always the first character. The function never returns a bare digit string, and the digits after the plus sign never start with a trunk prefix or a separator.
