## How the SMS gateway uses the result

The normalised numbers are eventually handed to our SMS gateway adapter, which wraps the provider's HTTP API. The adapter is not part of this module, but its behaviour explains several decisions made here.

The provider accepts a recipient only in E.164 form, with the leading plus sign. It does not accept national-format numbers, numbers with spaces or brackets, or bare digit strings without the plus sign. Anything else is rejected with an error, and rejected messages are still billed at a reduced rate. Before the move to `normalizePhone`, the adapter tried to fix numbers itself by stripping characters and prepending a calling code. That repair logic was the source of most of our wrong-recipient incidents, and it has been deleted. The adapter now sends the stored string verbatim and never alters it.

The provider also has a per-country routing table. Messages to calling codes we have no contract for are dropped silently, which is one more reason why the function must refuse calling codes outside the country table rather than passing them through: a silent drop is worse than a visible `null`, because nobody is told that the customer received nothing.

For cost reporting, the adapter tags each message with the calling code of the recipient. It finds the calling code by comparing the beginning of the E.164 string with the calling codes in the same country table that this module exports for internal use. That only works because every successful result starts with a plus sign immediately followed by one of those calling codes, with nothing in between.

Delivery receipts come back from the provider with the recipient number in the same E.164 form. The receipt handler looks up the order by that exact string. Any difference in formatting between what we sent and what we stored, even a single character, would break that lookup, which is one more reason why the function has exactly one output form per number.
