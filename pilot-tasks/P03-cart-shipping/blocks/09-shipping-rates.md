## Shipping rates

The customer chooses a shipping method at checkout, and the cart records it in `shippingMethod`. There are two methods. Standard shipping is delivered by post, normally within three to five working days; its rate is `599` cents. Express shipping is delivered by courier on the next working day if the order is placed before two in the afternoon; its rate is `1499` cents. The shipping charge reported in `shippingCents` is based on the rate of the chosen method.

The rates are flat. They do not depend on the number of items, their weight, their size or the delivery address. Large items such as bags of compost do cost more to send, but the commercial team decided to absorb that cost into product prices rather than expose customers to a complicated rate table. Remote addresses that couriers do not serve are offered only the standard method by the checkout, so the function never sees an express cart that cannot be delivered.

A cart with nothing to ship has no shipping charge. When no line in the cart has a quantity greater than zero, including when the cart has no lines at all, `shippingCents` is `0` whichever method is selected. This keeps the cart drawer from showing a delivery charge to a customer who has not added anything yet. A cart that contains only free items, such as seed packets with a unit price of `0`, still needs to be posted and is charged the rate of its method like any other cart.

Discount codes do not reduce the shipping charge, as explained in the section on the discount limit, and the shipping charge is never included when calculating a percent code.

The rates are fixed in code as named constants. They change at most once a year, when the postal service and the courier publish new prices, and each change is a reviewed code change rather than a configuration setting. The checkout page shows the same constants next to each method, imported from the same module, so the displayed rate and the charged rate cannot drift apart.
