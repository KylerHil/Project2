## Audit and retention

Tax law requires Northbean to keep every issued invoice for ten years and to be able to reproduce it on request. Ledgerline meets that requirement by storing the lines of each invoice and the tax rates that applied on its date, and by regenerating the document from them whenever it is needed. It does not store the totals separately. The figures on a regenerated invoice are therefore whatever `invoiceTotals` computes from the stored data, which is why the function's rules, once in production, must not change in ways that would alter the figures of existing invoices.

Any change to the calculation rules is treated as a change with legal consequences. It needs the approval of the finance lead and a note to the accounting firm, and it must come with a plan for invoices issued under the old rules. In practice that means the old rules would have to be kept alongside the new ones and selected by invoice date, which nobody wants. The rules in this specification have therefore been written to be correct and complete from the start, and implementations must follow them exactly instead of improving on them.

Tax inspectors occasionally request a sample of invoices together with an explanation of how their figures were computed. The finance team answers such requests with the relevant parts of this specification and the regenerated invoices. An inspector who recomputes an invoice by hand must arrive at the same figures, so the calculation must be one that a person can follow with a calculator and the printed invoice, without access to Ledgerline.

Logs produced around invoice calculation are kept for one year. They contain invoice numbers and error messages but never prices, quantities or customer details, which is one reason why the error messages of this function are restricted to SKUs and tax codes.

Deleting an invoice is not possible once it has been issued. Corrections are made by issuing a credit note and a new invoice.
