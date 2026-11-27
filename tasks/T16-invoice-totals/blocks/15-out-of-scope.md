## Out of scope

The following features are deliberately not part of `invoiceTotals`. Implementations must not add them, and tests check that the result contains exactly the fields described in the signature.

**Discounts.** Invoice-level discounts, early-payment discounts and promotional codes are not applied here. Any discount that a customer receives has already been folded into the unit prices of the lines before they reach the function.

**Shipping and fees.** Delivery charges, pallet deposits and handling fees are separate lines on the invoice when they apply, with their own SKU and tax code. They are not extra parameters of the function and are not added to the total in any other way.

**Currencies.** All amounts are in the currency of the invoice, which the function does not know about. Northbean invoices only in euros today. There is no currency conversion and no rounding to currency-specific precision; a cent is always the smallest unit.

**Credit notes.** Credit notes reverse all or part of an invoice. They are produced by a separate function with its own rules for negative amounts, and `invoiceTotals` rejects negative quantities and prices instead of trying to handle them.

**Tax-inclusive prices.** Some retail systems store prices including tax and work backwards to the net amount. Ledgerline stores all unit prices net of tax, and the function always adds tax on top of net amounts. There is no option to treat prices as tax-inclusive.

**Reverse charge and exemptions.** Supplies to customers in other countries that fall under reverse-charge rules use a dedicated tax code with a rate of zero, configured by the finance team. The function treats it like any other zero-rated code and has no special knowledge of the rules behind it.

**Formatting.** The function returns integer cents. Formatting amounts as currency strings is done by each caller.
