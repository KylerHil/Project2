## Tax per line

Tax is calculated for each invoice line on its own: the line's net amount is multiplied by the rate of its tax code and rounded half up to whole cents. The tax for a tax code is the sum of these rounded line amounts, and the invoice's tax is the sum over all lines. Tax is never computed on a subtotal of several lines and rounded only once, even when the lines share a tax code.
