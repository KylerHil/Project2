## Multiple discount codes

Customers may enter more than one discount code, and the commercial team allows codes to be combined. The cart's `discountCodes` array lists them in the order they were entered. The discount is the sum of the contributions of all codes in the cart, each calculated as described for its kind. A cart with a ten percent code and a fixed code worth `500` cents, and a subtotal of `4000` cents, has a discount of `400 + 500 = 900` cents.

Because every percent code is calculated from the same subtotal, the order in which codes were entered never changes the discount. Two ten percent codes on a `4000`-cent subtotal give `400 + 400 = 800` cents, not ten percent of the remaining amount after the first code. The commercial team chose this additive rule because customers found compounding percentages confusing and because it makes the discount independent of the order of entry.

The same code must not be counted twice. Customers sometimes enter a code again after a page reload, and the checkout form does not always prevent it. Two entries are the same code when their `code` text is equal ignoring differences of upper and lower case, so `"spring10"` and `"SPRING10"` are the same code. When a code appears more than once, only its first occurrence in the array counts and later occurrences are ignored entirely, even if their `kind` or `amount` differs, which can happen when a promotion was edited while the customer had the page open.

There is no limit on the number of distinct codes. In practice customers rarely have more than two, but the function must handle any number. Codes are not ranked against each other, and there is no "best code wins" rule; every distinct code counts.

An empty `discountCodes` array gives a discount of `0`. The discount is always reported in the `discountCents` field as a non-negative amount, even when the customer has no codes at all.
