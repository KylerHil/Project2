## Gift wrapping

Gift-wrapped orders are packed by a small team at a separate bench, where each parcel is wrapped by hand and a card is printed with the customer's message. That bench works through each day's gift orders in the afternoon and hands them to the loading dock first thing the following business day.

As a result, when `giftWrap` is `true`, the ship date is the next business day after the processing date. When `giftWrap` is `false`, the parcel leaves on its processing date, and the ship date equals the processing date.

For example, with no holidays, a gift-wrapped order processed on Wednesday 2026-04-15 ships on Thursday 2026-04-16, and one processed on Friday 2026-04-17 ships on Monday 2026-04-20. Without gift wrap, both would ship on their processing dates.

Gift wrap adds exactly one business day, regardless of how many items are in the order and regardless of the service level. Express customers who choose gift wrap are told, on the checkout page, that wrapping adds a day; the function's job is only to include that day in the estimate.

The ship date, like the processing date, is an intermediate value. It is not returned, but it is the starting point from which transit days are counted, so getting it right matters for every estimate.

There are no other packing options that affect the ship date. Fragile items such as glass cloches and ceramic pots are packed at the normal benches with extra padding, which takes a few more minutes but not an extra day. Orders containing seeds and live plants are packed at the normal benches too; live plants used to have a two-day hold to check for pests, but plants now arrive from the nursery already inspected and the hold was removed. Engraving of tool handles was offered as a trial in 2024 and dropped, so there is no engraving field and no engraving delay.
