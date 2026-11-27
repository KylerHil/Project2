## Line amounts and the subtotal

The net amount of a line is its quantity multiplied by its unit price. Both are whole numbers, so the net amount is a whole number of cents and needs no rounding. For example, a line with quantity `12` and unit price `1850` has a net amount of `22200` cents.

The subtotal of the invoice is the sum of the net amounts of all its lines, in cents. It is reported in the result as `subtotalCents`. The subtotal does not depend on tax codes or tax rates in any way: it is the same number whatever the rates are, and lines with a zero-rated tax code contribute their full net amount to it like any other line.

A line with a unit price of `0` is valid. Northbean includes free samples of new coffees in many orders, and those appear on the invoice as lines with a price of zero so that the customer can see what was shipped. Such a line has a net amount of zero and contributes nothing to the subtotal or to the tax, but its tax code still counts as used on the invoice for the purposes of the tax breakdown.

Lines with the same SKU are not merged. Each line is a separate row of the invoice, and the function treats it independently of all other lines. In particular, the function must not combine lines with the same SKU or the same unit price into a single line before calculating, because the invoice document shows the lines exactly as they were entered and the figures must be traceable to them.

The quantity and the unit price are taken as given. The function does not apply volume discounts, customer-specific prices, minimum order charges or any other price adjustment. All of that happens earlier, when the order is priced, and the resulting unit prices are what reach this function. If an account manager grants a discount, it is already reflected in the unit price of the line.
