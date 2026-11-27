## Waiting on the customer

Many help-desk products pause the SLA clock while a ticket is waiting for information from the customer. Deskwise does not do this for first-response deadlines. The first response is, by definition, the first message from the support team, so before it is sent there is nothing the customer could be asked to provide, and no reason to pause.

Later stages of a ticket's life, such as the resolution target, do have pause rules, and they are computed by a different module with a different contract. That module is often confused with this one because it also counts business hours. It is not shared code, and changes to its pause rules must not leak into `slaDeadline`. If a future version of this function ever needs to support pauses, it will receive them as an explicit argument; it must never look them up on its own.

Similarly, a ticket that is merged into another ticket keeps its own deadline until the merge is complete, and the ticket service then discards the deadline of the merged ticket. A ticket that is reopened after being closed is treated as a new ticket with a new opening time, and the ticket service calls `slaDeadline` with that new opening time. Neither case needs special handling here.

Tickets that arrive while an outage notice is published on the status page are also handled normally. During large outages the team lead may decide to send a single bulk response to all affected customers, which counts as the first response for each of those tickets, but the deadline calculation is unchanged.

In short, `slaDeadline` always computes a single, simple quantity: the moment at which the response budget for the given ticket is used up, starting from its clock start and counting only SLA minutes. All state transitions of a ticket are handled by callers, which decide when the function needs to be called again.
