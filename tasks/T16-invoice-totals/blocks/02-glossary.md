## Terms used in this module

**Invoice line.** One row of an invoice: a product or service identified by its SKU, a quantity, a unit price, and a tax code. An invoice has zero or more lines. Two lines may have the same SKU, for example when a customer orders the same product at two different prices under a promotion.

**SKU.** Northbean's stock-keeping unit code, such as `BEAN-ESP-1KG` or `CUP-12OZ-1000`. SKUs identify lines in error messages and logs; they play no part in the calculation.

**Unit price.** The price of one unit of the line's product, before tax, in whole cents.

**Net amount.** The amount of a line before tax: its quantity multiplied by its unit price, in cents.

**Subtotal.** The sum of the net amounts of all lines of an invoice, in cents. On the invoice document it is labelled "Net total".

**Tax code.** A short string that identifies a tax treatment, such as `STD` for the standard rate, `RED` for the reduced rate that applies to most food items including roasted coffee, and `ZERO` for zero-rated supplies such as certain training courses. Each line has exactly one tax code.

**Tax rate.** The rate that applies to a tax code, expressed in basis points: hundredths of a percent. A rate of `2000` is twenty percent, a rate of `500` is five percent, and a rate of `0` is zero percent.

**Tax.** The amount of tax charged on an invoice, in whole cents. On the invoice document it is labelled "Tax".

**Total.** The amount payable by the customer: the subtotal plus the tax, in cents. On the invoice document it is labelled "Total due".

**Tax breakdown.** The tax of the invoice split by tax code, which must be shown on every tax invoice and is reported in the accounting export.

**Basis point.** One hundredth of one percent, or one ten-thousandth of the amount it applies to.
