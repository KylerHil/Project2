## Plan values

The `plan` column names the end customer's subscription tier. After trimming, the value is compared with the three plan names `free`, `pro` and `enterprise` without regard to letter case, and the stored `plan` is always the lower-case name. A cell containing `"Pro"`, `"PRO"` or `" pro "` therefore produces `plan: "pro"`.

Any other value makes the row invalid, and the row is skipped. This includes plausible-looking variants such as `"professional"`, `"Enterprise plan"`, `"free trial"` or `"ent"`, as well as an empty value. Ledgerline deliberately does not guess what users meant: plan names determine how much an end customer is billed, and a wrong guess could send an incorrect invoice, which is much worse than a skipped row that the user can correct and import again.

Plan names were chosen to match the labels shown everywhere in the Ledgerline interface, so users who build their files from Ledgerline's own export can always re-import them unchanged. The export writes plan names in lower case, but files that pass through a spreadsheet are often edited by hand, which is why the comparison ignores case.

The set of plans is fixed for the whole platform. Users cannot define their own plans in this version of Ledgerline; custom plans and price lists are a separate feature that maps onto these three tiers internally. If a future version adds a fourth tier, the `Plan` type and this rule will change together.

The plan of an existing customer can be changed by importing a file with a different plan for the same external id. Whether that change is applied, and whether it triggers a prorated invoice, is decided by the import service after this function returns; this function simply reports the plan found in the row. It does not compare the plan with anything stored in the database.
