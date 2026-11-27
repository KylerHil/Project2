## Phone number

The `phone` field is optional for standard and economy shipping. For express shipping it is required: if the trimmed `phone` is empty and the method is `"express"`, the error is `REQUIRED`. The express carrier sends a text message on the morning of delivery and calls the recipient if there is a problem with the delivery, and its API refuses express labels without a number.

When the phone field is not empty, whatever the method, it must look like a phone number. The trimmed value may contain only ASCII digits, spaces, parentheses, hyphens, and a single plus sign as the very first character. It must contain at least 7 and at most 15 digits in total, counting only the digits and ignoring the other characters. If the value breaks any of these conditions, the error is `INVALID_FORMAT`. For example, `+1 801 555 0142`, `(801) 555-0142` and `040 5550 1234` are fine, while `555-01` has too few digits, `call me 8015550142` contains letters, and a number with sixteen digits is too long.

The limit of 15 digits is the maximum length of an international number under the E.164 standard. The minimum of 7 digits catches numbers where the customer typed only part of the number or confused the field with the postal code.

The function does not check that the number belongs to the destination country, does not require a country prefix, and does not reformat the number. The express carrier accepts national numbers for domestic parcels, and the label printer adds the country prefix when needed. Extensions such as `x204` are not supported and are reported as invalid, because the carriers cannot dial them.

Phone numbers are personal data. The function must not log them, and the validation error never includes the number itself, only the field name and the code. Customer service agents see the original value in the order screen, which has its own access controls.
