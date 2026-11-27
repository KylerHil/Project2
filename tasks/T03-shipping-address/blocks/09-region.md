## Region

For addresses in the United States and Canada, the region is required and must be a two-letter code in capital letters, such as `UT` for Utah or `BC` for British Columbia. If the trimmed `region` is empty for one of these countries, the error is `REQUIRED`. If it is not empty but is not exactly two capital ASCII letters, the error is `INVALID_FORMAT`. Full names such as `Utah`, lower-case codes such as `ut`, and codes with periods such as `U.T.` are all invalid.

The function checks only the shape of the code, not whether it is a real state or province. The list of valid codes changes rarely, but it is long and it differs between the two countries, and the carriers already check it. A wrong but well-formed code, such as `ZZ`, passes this function and is caught at label creation, which happens rarely enough that it is handled by hand.

For Germany and the Netherlands, the region is not used at all. Whatever the field contains is ignored: it is never required, never checked for format, and never reported. Customers in those countries sometimes fill in a federal state or province because the form shows the field, and the function must not complain about that. The web shop hides the field for those countries, but the app and the marketplace feed do not.

When the country is missing or unsupported, the region is also not checked, because it is unclear whether a region is needed. The customer will be asked to fix the country first.

The region field was added for the United States first, because the carrier's label API requires it for domestic parcels. Canada followed when Northbank started shipping there. Requiring capital letters avoids a whole class of label problems in which the carrier's system treated lower-case codes as unknown and sent the parcel to manual sorting.

Puerto Rico and other territories are treated as part of the United States and use their own two-letter codes, such as `PR`.
