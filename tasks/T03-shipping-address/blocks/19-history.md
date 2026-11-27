## Change history

- **v1.0**: required recipient, first address line, city, postal code and country for United States addresses only. Errors were returned as a single string message.
- **v1.1**: changed the result to an array of field and code pairs so that the web shop could show each error next to its input.
- **v1.2**: added Canada, the region rule for both North American countries, and the Canadian postal code format.
- **v1.3**: added the label length limits after the warehouse reported that one parcel in four hundred needed manual label editing.
- **v1.4**: added trimming of all values before checks, after a support spike caused by trailing spaces in pasted postal codes.
- **v1.5**: added Germany and the Netherlands with the Rotterdam warehouse, and made the region rule apply only to the United States and Canada.
- **v1.6**: introduced the `method` argument and the `METHOD_UNAVAILABLE` code when express and economy shipping were launched. Before this version, every order shipped with the standard method.
- **v1.7**: made the phone number required for express shipping, at the request of the express courier, and added the phone format rule for every method.
- **v1.8**: documented the rule of one error per field and the fixed field order, after the marketplace import started storing error arrays in the hold queue.
- **v1.9** (current): moved the marketplace import onto this function, replacing the import's own address checks, and added the second marketplace to the import feed.

Older behaviour is not kept behind flags. All callers move to new rules at the same deploy. Orders that were accepted under older rules are not re-validated; they have already shipped or are already in the warehouse queue.

Each entry above corresponds to a tagged release of the checkout service. The release notes for each tag list the tests that were added and the customer service handbook pages that changed at the same time.
