## The accounting export

At the end of each month, Ledgerline produces a file for Northbean's external accounting firm. The file contains one record per invoice issued in the month, with the invoice number, the customer's tax identification number, the invoice date, the subtotal, the tax breakdown by code, the tax and the total. The accounting firm imports the file into its own system and uses it to prepare the periodic tax return.

The tax return asks for the total tax charged at each rate during the period. The accounting firm obtains those figures by adding up the `taxByCode` values for each code across all invoices of the period. Because the tax authority compares the return with the invoices it sees during audits, the figures in the export must be exactly the figures printed on the invoices, and the per-code figures of each invoice must add up exactly to its tax. The relationships between the fields of the result guarantee both.

The export also contains, for each invoice, the subtotal per tax code, which the accounting firm needs for the "net value of supplies" boxes of the return. That figure is computed by the export itself, as the sum of the net amounts of the lines with each code, and it is not part of the result of `invoiceTotals`. It is mentioned here only to explain why the export reads the lines again after calling the function.

Every few months the accounting firm runs a reconciliation that recomputes the tax of a sample of invoices from their lines and compares it with the exported figures. That reconciliation uses the rules in this specification, which the firm received when Ledgerline was introduced. Any difference is reported back as a query that the finance team must answer, so a deviation from the specified calculation creates real work for real people even when it is only a cent.

The export runs as a scheduled job and stops at the first invoice whose calculation throws.
