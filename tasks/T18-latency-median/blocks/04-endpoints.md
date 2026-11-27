## Endpoint keys

Each sample is assigned to an endpoint key of the form `METHOD route`: the method, a single space, then the route. For example, a `GET` on `/v2/shipments/:id` belongs to the endpoint `GET /v2/shipments/:id`. The key is exactly the string reported in the `endpoint` field of the output row.

The method part is converted to upper case before building the key, so samples with methods `get`, `Get` and `GET` all belong to the same endpoint and the key shows `GET`. No other change is made to the method; unusual methods such as `PROPFIND` are kept as they are, upper-cased.

The route part has any trailing slashes removed, so `/v2/orders`, `/v2/orders/` and `/v2/orders//` all belong to the endpoint with route `/v2/orders`. The single exception is the root route: a route that consists only of slashes becomes `/`, never an empty string. Apart from trailing slashes, routes are compared exactly. They are case-sensitive, so `/Docs` and `/docs` are different endpoints, and no other normalisation is applied: query strings never appear in templates, and placeholders such as `:id` are already in their canonical form.

Samples for the same route with different methods are always separate endpoints with separate rows. A busy route such as `/v2/shipments` usually appears twice in the report, once for `GET` (listing) and once for `POST` (creation), and their statistics must never be combined.

These normalisation rules were agreed with the dashboard team because the dashboard links each row to the gateway configuration page for that endpoint, which uses the same canonical form. If the key were built differently, the links would break and rows for the same endpoint would appear split across the report. Callers rely on the key format and may parse it by splitting on the first space, so the separator must be exactly one space character. The method and route values inside the samples themselves are left untouched; normalisation only affects the key used for grouping and reporting.
