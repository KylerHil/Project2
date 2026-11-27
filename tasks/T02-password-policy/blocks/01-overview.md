## Project overview

Ledgerly is a bookkeeping service for small businesses: bakeries, repair shops, independent pharmacies, and similar companies with one to fifty employees. Owners and their accountants use it to record sales, reconcile bank feeds, prepare quarterly tax returns and run payroll. Because a Ledgerly account gives access to bank connections and payroll data, the security team treats account passwords as one of the most important controls in the product.

The identity service is the part of the backend that creates accounts, handles sign-in, and manages password changes. It is a TypeScript package with its own small set of pure modules for policy decisions. This document describes one of those modules: the password policy check, exposed as the function `checkPassword`. Given a proposed password and some information about the account it is for, the function returns the list of policy problems with that password. An empty list means the password is acceptable.

The function does not hash the password, store it, compare it with old passwords, or look it up in any external breach database. Those steps belong to other components, which run only after the policy check has passed. Keeping the policy in a single pure function means that the signup page, the password reset page, the invitation flow for new team members, and the admin console all enforce exactly the same rules.

The same rules are also exposed to the front end through an API endpoint, so that the password field can show problems as the user types. The front end never implements the rules itself. When the policy changes, it changes in this function and nowhere else, and the change ships to every flow at once.

The rest of this document covers the result format, the information passed in with the password, every rule in the policy, how the function is called, and the expectations for performance, error handling, style and testing. Some rules were added after specific incidents, which are noted where they help explain the rule.
