## Length limits

Some fields have maximum lengths, which come from the label format shared by the three carriers Northbank uses. Each printed line on the label holds at most 35 characters, and the city box holds at most 30. The limits are:

- `recipient`: at most 35 characters,
- `line1`: at most 35 characters,
- `line2`: at most 35 characters,
- `city`: at most 30 characters.

A field whose trimmed value is longer than its limit gets the code `TOO_LONG`. Length is counted in Unicode code points, using `Array.from(value).length`, so that accented letters and other characters outside ASCII each count as one character. The limits are inclusive: a `line1` of exactly 35 characters is fine.

The length check runs only when the field is not empty. An empty required field is reported as `REQUIRED`, never as too long. A field that is too long gets no other error for the same field, because the customer needs to shorten it first and any other problem may disappear in the process. For example, a `recipient` that is too long is reported only as `TOO_LONG`.

The other fields do not have length limits of their own. The postal code, region, country and phone rules all check formats that imply a maximum length, so a separate limit would only produce confusing double reports.

The limits are strict because the carriers' label APIs reject longer values outright, and the warehouse then has to edit the label by hand. Before the limits were added, about one parcel in four hundred needed manual editing, most often because of long company names in the recipient field or long building descriptions in `line2`. Customer service now asks customers to shorten those values during checkout, where the customer is still present and can decide what to keep.

Product has asked whether the limits could depend on the carrier. They cannot yet, because the warehouse prints labels before the carrier is finally chosen.
