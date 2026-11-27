## Validity checks on the national significant number

Whichever way the country was determined, the candidate national significant number must pass two checks before a result is returned.

First, its length must be allowed for the country. The allowed lengths are given in the country table. For Germany any length from seven to eleven digits inclusive is accepted; for every other supported country there is a single exact length. A number that is one digit too short or one digit too long is rejected, not padded or trimmed. Customers do sometimes drop or double a digit, and the only safe reaction is to fall back to e-mail.

Second, its first digit must not be `0`. No supported country issues national significant numbers that start with zero, so a leading zero here always means something has gone wrong: a trunk prefix after a calling code, a digit pasted from a neighbouring field, or a mis-typed number. For the North American plan there is an additional rule: the first digit must not be `1` either, because area codes in that plan never begin with `1`. This is why `1 1 415 555 0132` is not rescued by removing more than one trunk prefix: after one digit is removed, eleven digits remain, and the length check fails anyway.

These checks are applied after the calling code and the trunk prefix (if any) have been removed, never before. They look only at the national significant number.

The function does not check whether a number is a mobile number, a landline, a premium-rate number or a number that is currently assigned. Our SMS provider already reports undeliverable numbers back to us, and modelling those distinctions per country would make this module an order of magnitude larger without changing many results.

If any check fails, the result is `null`. There is no partial result and no attempt to correct the input in any way other than those described for separator removal and the trunk prefix.
