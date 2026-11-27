## Project overview

Northbean Roasters is a coffee roastery that sells wholesale to cafés, restaurants, office caterers and a few small grocery chains. Besides roasted coffee, it sells brewing equipment, spare parts, cleaning products, paper cups and barista training courses. Wholesale customers order through a trade portal or through their account manager, and every order results in an invoice.

Invoices are produced by Ledgerline, Northbean's in-house billing application. Ledgerline was written in TypeScript to replace a spreadsheet-based process that had become unmanageable as the number of trade customers grew past a few hundred. It stores orders, prices, customer terms and tax settings, and it produces invoice documents, payment reminders and the monthly export for the accounting firm that prepares Northbean's tax returns.

The `invoiceTotals` function computes the money figures of an invoice from its lines and the tax rates in force: the subtotal before tax, the tax, the total payable, and the tax broken down by tax code. It is the only place in Ledgerline where these figures are calculated. The invoice document, the trade portal's order preview, the payment reminder e-mails and the accounting export all call this function, and none of them may compute totals on their own.

The figures produced here are legally significant. They appear on tax invoices that customers use to reclaim input tax, and they are reported to the tax authority through the accounting export. If two parts of Ledgerline disagreed by even a cent, the accounting firm would have to reconcile the difference by hand, and the tax authority could question the invoices. For that reason the calculation rules are specified exactly, including how fractions of a cent are handled, and the implementation must follow them precisely rather than applying whatever rounding seems natural.

All amounts are integers in cents. The function never works with fractional currency amounts in its inputs or outputs.
