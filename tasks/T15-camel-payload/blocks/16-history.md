## History of this module

In the first version of the gateway, responses were passed to the clients without any conversion, and the client core used snake_case property names throughout. That worked, but it meant the TypeScript code mixed two naming styles everywhere, and the linter configuration had to be relaxed for every file that touched booking data. When the shared client core was introduced, the team decided to adopt camelCase consistently and to do the conversion once, in the gateway.

The first implementation of the conversion used a popular open-source case-conversion package. It worked for most fields, but it had three properties that caused production incidents over the following months. It converted string values that looked like identifiers, which broke the status badges described with the client expectations. It removed leading underscores, which broke cache invalidation in the apps because `_version` arrived as `version`. And it treated digits as word boundaries in a way that turned `address_line_2` into `addressLine_2` in one release and `addressLine2` in the next, after a minor version upgrade of the package.

After the third incident the team replaced the package with the small hand-written function specified here, with the rules written down explicitly and covered by tests. The rules were chosen to match the existing client code wherever it had already adapted to the package's behaviour, which is why the digit rule and the leading-underscore rule are written the way they are.

The key-collision check was added later, after a booking-system migration temporarily returned both the old and the new spelling of a field, and the apps showed the stale value for two days because the package had kept whichever key came last.

The signature has stayed the same since the hand-written version replaced the package, and keeping it stable is a goal: the function is imported in several places beyond the gateway pipeline.
