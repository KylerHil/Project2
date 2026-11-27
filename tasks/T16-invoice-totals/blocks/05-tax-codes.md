## Tax codes and rates

Each line's tax code is looked up in the `taxRates` record to find the rate that applies to the line. Tax codes are compared exactly, as case-sensitive strings, with no trimming. The codes used in Ledgerline's settings are short upper-case strings, and lines are always created with a code chosen from a list in the user interface, so a mismatch in case or spacing indicates a data problem rather than a variant spelling.

If a line's tax code is not present in `taxRates`, the function throws an `Error`. The message must contain the tax code that could not be found. This happens in practice when a tax code has been retired in the settings while an old draft invoice still refers to it, and the account manager needs to be told which code to replace. The function must not fall back to a default rate, must not treat the missing code as zero-rated, and must not skip the line.

A rate must be a whole number of basis points from `0` to `10000` inclusive. If the rate found for a line's tax code is not an integer or is outside that range, the function throws a `RangeError` whose message contains the tax code. Rates are entered by the finance team in Ledgerline's settings screen, which validates them, but the settings are also imported from a file once a year when rates change, and that import has produced fractional rates by mistake before. Rates for codes that no line uses are not checked, since they do not affect the invoice.

A rate of zero is valid and common. Lines with a zero-rated tax code produce no tax, but their tax code still appears in the tax breakdown with the value `0`, because tax invoices must list zero-rated supplies separately.

The same tax code can apply to many lines on one invoice, and most invoices use only one or two codes. A typical café order has coffee at the reduced rate and cups or cleaning products at the standard rate.
