## Project overview

Fernbrook Supply is an online shop for garden tools, seeds and outdoor furniture. It ships every order from a single fulfilment centre, and roughly 70 percent of its yearly revenue arrives between March and June, when customers are impatient to get planting. Telling customers honestly when a parcel will arrive is the single biggest factor in the shop's customer satisfaction scores, and over-promising has been the most common reason for complaints and refunds.

`estimateDelivery` computes the estimated delivery date that is shown to a customer for one order. It receives a description of the order and returns a single calendar date. The estimate is shown on the checkout page before the customer pays, printed in the order confirmation email, stored on the order record, and used by the customer service team when a customer asks where their parcel is.

The estimate is a promise made from the warehouse's point of view. It combines when the warehouse starts work on the order, how long packing takes, and how many days the chosen carrier service needs to reach the customer's region. All of these are expressed in business days, because neither the warehouse nor the carriers work at weekends or on public holidays.

The function is not a tracking system. It does not know where a parcel actually is, whether a carrier is running late, or whether an item is out of stock. Those situations are handled by other parts of the system, which may send the customer an updated date later. The estimate produced here is the baseline that those later updates are compared against, which is why it must be computed the same way every time for the same order.

The code lives in the `delivery-estimate` package of the shop's monorepo. It is owned by the fulfilment team and reviewed by the customer experience team, who care about the dates customers see.
