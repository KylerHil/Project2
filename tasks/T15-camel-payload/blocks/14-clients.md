## What the clients expect

The iOS and Android apps are built with a shared TypeScript core that holds the networking, state management and business logic. The customer web app and the partner widget use the same core. All of them consume gateway responses through generated TypeScript types, one per endpoint, which describe the converted payloads.

App developers rely on the generated types for autocompletion and for compile-time checks, and they rely on this specification when they need to know what a new booking-system field will be called before the types have been regenerated. A typical question in the team's chat is "the booking system just added `carbon_offset_kg`, what will that be in the app?", and the answer, `carbonOffsetKg`, should follow from the rules without anyone having to run the code.

The apps compare enumeration values from the booking system with constants in their source code. Those constants use the booking-system spelling, such as `"in_transit"` or `"FERRY_STANDARD"`, which is why the function must never change string values.

The apps read internal bookkeeping fields such as `_version` to detect stale data in their local cache, and they read `class_` on fare objects to show the travel class. Both spellings are fixed by the rules for unusual keys, and the app code has been written against them.

Some screens render data generically, for example the booking details screen, which shows every field of certain sub-objects as a label and a value. Those screens derive the label from the converted key by splitting it at upper-case letters, so the key format directly affects what customers see on screen. A wrongly converted key produces a wrong label, which customers do notice and report.

Clients never send camelCase keys back to the booking system directly. Request bodies go through the gateway's request adaptation, which is a separate function. The partner widget is embedded on third-party websites and is especially sensitive to unexpected key names, because partners cannot redeploy it quickly.
