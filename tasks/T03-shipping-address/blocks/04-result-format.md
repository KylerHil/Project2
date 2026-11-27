## Result format

`validateAddress` returns an array of `ValidationError` objects. Each object has a `field` and a `code`. The field is one of the eight address field names or the string `"method"`. The code is a short upper-case string that names the problem. An empty array means the address is valid for the chosen method.

The function reports every field that has a problem, not just the first one. The web shop shows each error next to its input, and customers expect to see all of them after pressing the button once. At the same time, each field gets at most one error. When a field has several problems, only the most basic one is reported, as described in the rules for each field. A field that is missing does not also get a format error, and a field that is too long does not also get a second error for the same field.

The errors are returned in the order of the fields in the `Address` interface: `recipient`, `line1`, `line2`, `city`, `region`, `postalCode`, `country`, `phone`, followed by `"method"`. This order matches the layout of the address form in the web shop and the app, so the first error in the array is always the one nearest the top of the form, which is where the form scrolls to. It also makes the output stable for snapshot tests and for the hold queue, which stores the array as JSON.

Each rule in this document names the code it uses. The codes are part of the API contract: the web shop, the app and the hold queue all translate them into messages, and the warehouse dashboard counts them. Do not invent new codes for cases the rules do not mention, and do not add other properties to the error objects, such as messages or the offending value.

The function returns a new array and new error objects on every call. Callers may modify them, for example to add errors from the payment step.
