## Project overview

Northbank Supply is an online store for hardware, camping gear and workshop tools. It ships from two warehouses, one in Salt Lake City and one in Rotterdam, to customers in the United States, Canada, Germany and the Netherlands. Most orders are placed through the web shop, but a growing share comes from a mobile app and from two marketplaces that forward their orders through an import feed.

The checkout service is the TypeScript backend that turns a cart into an order. It calculates prices and taxes, reserves stock, and decides how the parcel will be shipped. This document describes one function from that service, `validateAddress`, which checks a delivery address together with the chosen shipping method before the order is accepted. It returns a list of problems. An empty list means the address can be used for that method and the order can move on to payment.

The function exists because bad addresses are expensive. A parcel that the carrier cannot deliver comes back to the warehouse weeks later, the customer is unhappy, and the shipping cost is lost twice. Before the function existed, the web shop, the mobile app and the marketplace import each had their own address checks, and they disagreed. Customers could place an order in the app that the web shop would have refused, and the warehouse found out only when the carrier rejected the label.

`validateAddress` is now the single place where these rules live. It does not call any external address verification service, does not geocode anything, and does not correct the address. It only reports problems, field by field, so that the caller can show them next to the right input or put the order on hold for a human to review.

The rest of this document describes the address model, the result format, each rule, the shipping methods, how the function is called, and the expectations for style, error handling, performance and testing.
