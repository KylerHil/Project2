## Callers

Four parts of the system call `validateAddress`.

**Checkout page.** The web shop and the mobile app send the address to `POST /checkout/address-check` each time the customer leaves a field and when they pick a shipping method. The endpoint calls the function and returns the array. The page shows each error under its input. When the array contains a method error, the page shows it next to the shipping method selector instead.

**Rates module.** Before showing prices, the rates module calls the function once for each shipping method with the current address. A method whose result contains any error is not quoted and appears greyed out, with the first error as a tooltip. A method is quoted only when the result for it is empty.

**Order submission.** When the customer presses "Place order", the submit handler calls the function one last time with the chosen method. If the result is not empty, the order is not created and the page shows the errors. This is the check that counts; the earlier calls are only there to help the customer while typing.

**Marketplace import.** The import job receives orders from two marketplaces in nightly and hourly batches. It maps each order's address and method to the Northbank model and calls the function. Orders with an empty result go straight to the warehouse. Orders with errors go to the hold queue, together with the error array, where an agent contacts the customer through the marketplace's messaging system.

None of the callers trims or changes the address before calling the function, and none of them adds rules of their own. When the warehouse or a carrier asks for a new rule, it is added here and every caller picks it up on the next deploy. The customer service handbook has a page per error code that explains to agents what to ask the customer.
