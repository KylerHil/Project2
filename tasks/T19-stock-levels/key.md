## Damaged returns

Only returns whose `condition` is `"resellable"` add their quantity to the receiving warehouse's stock of that SKU. A return whose `condition` is `"damaged"` adds nothing: the units go straight to the quarantine cage for write-off and never become sellable stock. A posted damaged return therefore leaves every warehouse and SKU total exactly as it would be without that movement, and on its own it never creates an entry in the result.
