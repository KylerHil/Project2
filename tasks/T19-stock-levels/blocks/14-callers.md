## Callers

Several parts of Packwell and the surrounding systems call `stockLevels`. None of them is in scope for this function, but knowing how they use the result explains several of its rules.

The **replenishment dashboard** is used by the purchasing team every morning. It calls the function with the full log for the selected warehouses, then compares each SKU's stock level with the reorder point configured for that SKU. Rows below the reorder point are suggested for a purchase order. The dashboard also highlights negative stock levels so that buyers do not reorder against a figure that is clearly wrong.

The **nightly reconciliation job** calls the function once with the whole log and compares the result with the latest cycle counts entered by warehouse staff. Any difference larger than a configurable tolerance becomes an exception for the warehouse supervisor. The reconciliation job treats a missing SKU in the result as a stock level of zero.

The **web store stock endpoint** answers "is this product available near me?" for every product page view. It loads the movements for the two or three warehouses closest to the customer, calls the function, caches the result for sixty seconds and returns a simplified in-stock flag per SKU. It never shows exact quantities to customers.

The **historical stock report** lets finance see stock at the end of any past month. It filters the movement log to movements dated on or before the chosen day and then calls the function, which is why `stockLevels` itself must not filter by date.

The **retailer portal**, used by independent shops that resell Tallgrass gear, shows approximate availability by region. It calls the web store endpoint rather than the function directly.

All of these callers rely on the same definition of stock. If a rule in this specification changes, every caller changes behaviour at the same time, which is the intended effect of keeping the calculation in one function.
