## Callers

There are three callers of `normalizePhone` in the codebase today, and their needs shaped the design.

The **order-ingestion service** receives orders from shops through our REST API and through a file-drop integration. Each order carries a free-text phone field and a shipping country. The service calls `normalizePhone(order.phone, order.shippingCountry)` once, stores the result in the `recipient_e164` column, and stores `null` when the result is `null`. Orders with a `null` number are flagged in the shop dashboard so that the shop can correct the data, but delivery proceeds normally and customers are notified by e-mail.

The **deduplication job** runs every night. It groups customers by normalised phone number to detect shops that create a new customer record for every order. It re-normalises every stored raw number with the current code before grouping, which is why the function must be deterministic and idempotent, and why two different spellings of the same number must give exactly the same string.

The **shop dashboard** shows each shop its customer address book in the browser. When a shop employee edits a phone number, the dashboard calls the same function on every keystroke to show a small green tick or a grey "will use e-mail" label next to the field. This caller is the reason the function must be fast, must not throw, and must not import anything that is unavailable in browsers.

No caller passes a default country that it has not read from an order or a shop setting. In particular, there is no global default such as "assume Germany" anywhere in the system, and the function must not introduce one.

All three callers treat the result as opaque. They do not parse the calling code back out of it, apart from the analytics export, which counts results by their first few digits to estimate how many customers use a phone number from another country than the one they ship to.
