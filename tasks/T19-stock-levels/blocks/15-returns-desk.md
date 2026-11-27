## Returns desk workflow

Customer returns are handled at a dedicated returns desk in each warehouse. Retailers and web store customers request a return authorisation through the retailer portal or the web store, print a label, and send the parcel to the warehouse named on the authorisation, which is usually the warehouse that originally shipped the order.

When a parcel arrives, a returns clerk scans the authorisation barcode, opens the parcel and checks that the contents match the authorisation. Each SKU in the parcel is recorded as a separate return movement, so a parcel containing two different products produces two movements. The clerk enters the number of units of that SKU and then inspects the goods.

The inspection result is stored in the movement's `condition` field. The clerk chooses `"resellable"` or `"damaged"` from a drop-down on the returns screen, following a checklist that covers packaging, tags, missing parts and signs of use. The finance team's refunds service reads the condition to decide whether the customer receives a full refund or a partial one, and the quality team uses it to spot products with high failure rates. These downstream uses are outside the scope of `stockLevels`.

Return movements are posted as soon as the clerk saves the screen. If the clerk makes a mistake, for example choosing the wrong SKU or entering the wrong number of units, a supervisor voids the movement and the clerk records a corrected one, following the same voiding process as for every other kind of movement.

Returns account for a small share of movements, roughly three percent of the log, but they are concentrated after the holiday season and at the end of the summer, when retailers send back unsold seasonal stock. During those weeks the returns desks at `"DEN-1"` and `"SLC-2"` each process several hundred parcels a day, and the accuracy of the resulting stock figures is watched closely by the purchasing team.
