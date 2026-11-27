## Reserved words

Some names are kept by Fernpost and may never be registered by members. If the candidate is equal to one of the reserved words, ignoring letter case, the result is `RESERVED`. The comparison is a whole-name comparison: the reserved word must be the entire candidate. Names that merely contain a reserved word, such as `admin2`, `rootgrower` or `helpful-hannah`, are not reserved and continue to the next check.

The reserved words are:

`admin`, `administrator`, `root`, `system`, `support`, `help`, `staff`, `moderator`, `mod`, `fernpost`, `api`, `www`, `null`, `undefined`.

Most of these protect members from impersonation: a post signed by `Support` or `Moderator` would look official. `api` and `www` would collide with site routes under the profile address scheme on some older reverse proxy configurations. `null` and `undefined` are on the list because a member called `null` once broke the weekly digest emails, which treated the name as a missing value and skipped the member's whole group.

Letter case does not matter for this rule, so `Admin`, `ADMIN` and `aDmIn` are all reserved. The list is stored in lowercase in the source, and the candidate is lowercased before it is looked up. The list is small and fixed in the code; it is not loaded from configuration or a database, and the function should not accept it as a parameter. Adding a word requires a code change, a review from the trust and safety team, and a new test.

The reserved check runs after all the shape rules, so a reserved word that also breaks a shape rule gets the shape code. Every reserved word happens to satisfy the length, character, start, end and separator rules, so in practice this ordering only matters if a new word that breaks a shape rule is added. The reserved check runs before the taken check, so `root` is reported as `RESERVED` even when `root` also appears in the taken list.
