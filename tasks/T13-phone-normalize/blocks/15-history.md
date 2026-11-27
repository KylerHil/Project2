## History of this module

The first version of the notification service, written in the company's first year, did no normalisation at all. It passed the raw phone field to the SMS provider and relied on the provider's own lenient parsing. When the provider removed lenient parsing from its API two years later, about a fifth of all messages started failing overnight, and a quick fix was shipped that prepended the shipping country's calling code to anything that did not already start with a plus sign.

That quick fix lasted far longer than intended. It produced numbers such as `+49030901820`, with the trunk prefix left in place, which the provider accepted for some routes and rejected for others. It also attached the wrong calling code whenever the customer's phone was from a different country than the delivery address, which led to the incident in which several hundred delivery notifications in one week were sent to unrelated people.

After that incident, the team evaluated two options: adopting a full-featured open-source phone-number library, or writing a small, strict normaliser covering only the countries we deliver to. The library was rejected mainly because of bundle size in the shop dashboard (it added more than two hundred kilobytes) and because its permissive parsing occasionally accepted inputs we wanted to refuse. The small normaliser was chosen, with the explicit goal of preferring `null` to any guess.

Since then, the country table has grown from two countries to five. Australia was added most recently, together with its nine-digit national significant number. Each addition went through the same process: collect a sample of real raw numbers from orders to that country, check that the rules produce the expected results for all of them, add the examples to the test suite, and only then enable the shop integrations for that country.

The function signature has not changed since the first release of the normaliser, and keeping it stable is a goal in itself.
