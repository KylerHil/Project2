## Out of scope

Several things that phone-number libraries commonly do are intentionally left out of `normalizePhone`. Each item below was discussed and rejected, and implementations should not add them back as a convenience.

**Formatting for display.** The function produces E.164 only. Grouping digits for display, such as turning `+442079460018` into `+44 20 7946 0018`, is done in the dashboard with a separate formatter that operates on E.164 input. The normaliser itself never produces spaces.

**Extensions.** Office numbers with extensions, written as `ext. 12`, `x12` or `#12`, are not supported. The letters or the hash sign make the cleaned string invalid, and the result is `null`. Text messages cannot be delivered to an extension anyway.

**Vanity numbers.** Letters are never translated to keypad digits. A number written as `1-800-FLOWERS` returns `null`.

**Short codes and emergency numbers.** Short numbers such as `112`, `999` or five-digit SMS short codes fail the length rules and return `null`. They are never valid delivery notification recipients.

**Number type detection.** The function does not tell mobile numbers from landlines. A landline passes if it satisfies the length and leading-digit rules. The SMS provider reports landlines as undeliverable, and that report is handled by the notification service.

**Guessing the country.** The function never looks at the length or shape of a national-format number to decide that it "must" belong to another country. A ten-digit number with default country `DE` is a German number, not a North American one.

**Multiple numbers.** If a field contains two numbers separated by a comma, a slash-free "or", or a line break, the function returns `null`. It does not pick the first or the last one. The slash is a separator and a line break is not, so a slash between two numbers produces one long digit string that fails the length check.
