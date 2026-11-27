## Email addresses

The `email` field is used to deliver invoices, so it is normalised and checked more strictly than other fields.

After trimming, the email value is converted to lower case with the standard `toLowerCase` method. Email providers treat addresses case-insensitively in practice, and storing them in lower case lets Ledgerline detect that `Ana@Example.com` and `ana@example.com` are the same address when it groups invoices. The stored `email` is always the lower-case form.

An email value is valid if it satisfies all of these conditions:

- it contains exactly one `@` character;
- there is at least one character before the `@` and at least one character after it;
- it contains no whitespace characters anywhere, which after trimming means no spaces, tabs or line breaks inside it.

A row whose email is not valid is skipped. Examples of invalid values are `"ana.example.com"` (no `@`), `"ana@@example.com"` and `"a@b@c"` (more than one `@`), `"@example.com"` and `"ana@"` (an empty part), and `"ana @example.com"` (an inner space). An empty value is also invalid, as for every required field.

These checks are intentionally simple. They catch the mistakes that actually occur in import files, such as a phone number pasted into the email column or two addresses in one cell separated by a space, without rejecting unusual but legitimate addresses. Ledgerline does not check that the domain has a dot, that it exists, or that the local part only uses certain characters, because every attempt to do so in the past rejected real customers' addresses. Deliverability is checked later by the email service, which marks bouncing addresses in the customer record.

Normalisation and validation apply only to the `email` column. Other columns that happen to contain email addresses, such as notes, are left untouched.
