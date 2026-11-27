## Operations

Changes to `cartTotal` change what customers pay, so they are deployed with care. Every change is reviewed by a developer and by a member of the commercial team, who checks the new tests against the business rules. Deployments that touch this module are scheduled for Tuesday or Wednesday mornings, away from weekend peaks and from the Monday newsletter, and never during the spring planting season's busiest weeks without the commercial director's agreement.

Because the function runs in both the server and the browser, a deployment briefly leaves some customers with an old browser bundle while the server already uses the new rules. If the two disagree on a total, the order service's safeguard catches the difference when payment is authorised and asks the customer to review the cart, which reloads the page and the new bundle. This is rare and harmless, but it is the reason that rule changes are announced to customer service a day in advance.

The order service records the four amounts for every order, and a nightly job recomputes them from the stored cart snapshot with the current function. Any order whose stored amounts differ from the recomputed ones is listed in a report for the finance team. Differences are expected for orders placed before a rule change and are explained in the change log; unexpected differences are investigated as potential bugs.

Rollback is a normal redeploy of the previous version. The function holds no state and stores nothing, so rolling back immediately restores the previous behaviour for new carts. Orders created in the meantime keep the amounts they were charged, and customer service handles any that need adjusting.

Metrics on average discount, average shipping charge and average total per order are published on the commercial dashboard every hour. A sudden change in any of them after a deployment triggers a review, regardless of whether anyone has complained.
