## Discount limit

A discount can never make the goods cost less than nothing. After the contributions of all distinct codes have been added together, the discount is limited to the subtotal: if the sum exceeds the subtotal, the discount reported in `discountCents` is exactly the subtotal. A customer with a `2000`-cent fixed code and a subtotal of `1500` cents therefore gets a discount of `1500` cents, not `2000`. The unused remainder of a fixed code is not carried over to shipping, to a later order or to store credit; it is simply lost, and the terms and conditions of every promotion say so.

The limit is applied once, to the combined discount, not to each code separately. A cart with two fixed codes of `800` cents each and a subtotal of `1000` cents has a combined contribution of `1600` cents, which is limited to `1000`. A cart with a subtotal of `0`, for example one containing only free seed packets, always has a discount of `0`, whatever codes it carries.

The discount only ever reduces the price of the goods. It never reduces the shipping charge, even when the codes are worth more than the goods. Customer service occasionally receives questions from customers who expected a large fixed code to cover delivery, and the canned reply explains that discount codes apply to items only. If the commercial team ever wants codes that cover delivery, that will be a separate kind of code with its own rules.

Because of this limit, the amount the customer pays for the goods, the subtotal minus the discount, is always between zero and the subtotal inclusive. Reports that analyse the effect of promotions rely on that property, and the finance team reconciles discount totals against it each month.

The limit applies only to the reported discount and the total. It does not change the subtotal, which always reflects the full value of the goods, and it has no effect on how each individual code's contribution is calculated.
