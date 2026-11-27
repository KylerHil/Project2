## National-format numbers

A number that is not in international format is interpreted as a national-format number of the default country. The default country's row in the country table supplies the calling code, the trunk prefix and the allowed length.

To turn a national-format number into a national significant number, the function looks at the first digit of the cleaned digit string. If it is equal to the default country's trunk prefix, that one digit is removed. Only one digit is ever removed, and it is removed only from the very start. Everything that remains is the candidate national significant number, which then has to pass the validity checks for that country. If those checks pass, the output is a plus sign, the calling code of the default country, and the national significant number.

Some worked examples:

- `030 901820` with default country `DE`: the trunk prefix `0` is removed, leaving `30901820`, which has eight digits and is valid. The result is `+4930901820`.
- `020 7946 0018` with default country `GB`: the result is `+442079460018`.
- `(415) 555-0132` with default country `US`: the first digit is not the trunk prefix, so nothing is removed. The ten digits are valid and the result is `+14155550132`.
- `1 415 555 0132` with default country `US`: the leading `1` is removed and the result is the same `+14155550132`.
- `02 9374 4000` with default country `AU`: the result is `+61293744000`.

The trunk prefix is optional in national format. A German customer may write `30 901820` without the leading zero, and that produces the same `+4930901820`. We see this mostly from shops that have a separate country selector and an "area code" field that already strips the zero.

National-format numbers are never reinterpreted as belonging to a different country. If `4930901820` is given with default country `US`, it is treated as a ten-digit United States number. It happens to be valid in length and is returned as `+14930901820`; whether such a number is in service is not something this function can know.
