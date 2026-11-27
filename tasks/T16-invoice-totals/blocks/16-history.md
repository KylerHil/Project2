## History of this module

Before Ledgerline, Northbean's invoices were produced from a spreadsheet template. Each account manager kept their own copy, and the formulas in the copies drifted apart over the years. Some copies used banker's rounding, some used half up, and one copy used a formula that silently truncated instead of rounding. The accounting firm spent several days each quarter reconciling invoices with the tax return, and once had to file a correction after an audit.

Ledgerline's first version computed totals in each screen separately, copying the logic from the order screen into the document generator and the export. Within a year the copies had diverged again, this time because one of them was changed to use floating-point percentages after a refactor. The order preview in the trade portal started to disagree with the invoices for some baskets by one cent, and customers noticed.

The current design, with a single `invoiceTotals` function that every caller must use and a written specification of its rules, was introduced after that incident. The rules were agreed with the accounting firm and the finance team in a series of meetings, and the firm reviewed the specification before the function went into production. The rounding convention and the treatment of zero-rated codes in the breakdown were confirmed explicitly at those meetings.

Rates in basis points were introduced at the same time, replacing percentages with decimals in the settings. Basis points make it possible to represent every rate in use as an integer and keep the calculation in integer arithmetic throughout, which removed a whole class of floating-point problems.

Since then the function has changed only once, when validation of rates was added after the annual rate import produced a fractional rate. The signature has not changed, and keeping it stable matters because the trade portal calls the function through Ledgerline's internal API.
